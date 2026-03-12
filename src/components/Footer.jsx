import { Link } from "react-router-dom";
import {
  Compass,
  Mail,
  Phone,
  MapPin,
  Instagram,
  Facebook,
  Twitter,
  CreditCard,
  Shield,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy text-white/70">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <Link to="/" className="flex items-center gap-2 mb-4">
            <Compass className="w-7 h-7 text-gold" />
            <span className="text-xl font-serif font-bold text-white">
              Voyage<span className="text-gold">Select</span>
            </span>
          </Link>
          <p className="text-sm leading-relaxed">
            Handpicked luxury travel experiences, curated by experts who've been
            there. Your journey starts with a single click.
          </p>
          <div className="flex gap-3 mt-5">
            <a href="#" aria-label="Instagram" className="p-2 rounded-full bg-white/10 hover:bg-gold/20 hover:text-gold transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" aria-label="Facebook" className="p-2 rounded-full bg-white/10 hover:bg-gold/20 hover:text-gold transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" aria-label="Twitter" className="p-2 rounded-full bg-white/10 hover:bg-gold/20 hover:text-gold transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">
            Quick Links
          </h3>
          <ul className="space-y-3 text-sm">
            {[
              { to: "/destinations", label: "Destinations" },
              { to: "/blog", label: "Travel Blog" },
              { to: "/testimonials", label: "Traveler Stories" },
              { to: "#", label: "About Us" },
              { to: "#", label: "Careers" },
            ].map((link) => (
              <li key={link.label}>
                <Link to={link.to} className="hover:text-gold transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">
            Contact
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-gold" />
              +1 (800) 555‑0199
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-gold" />
              hello@voyageselect.com
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-gold mt-0.5" />
              350 Fifth Avenue, Suite 4800
              <br />
              New York, NY 10118
            </li>
          </ul>
        </div>

        {/* Trust Signals */}
        <div>
          <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">
            Secure Payments
          </h3>
          <div className="flex flex-wrap gap-3 mb-5">
            {["Visa", "Mastercard", "PayPal", "Stripe"].map((name) => (
              <span
                key={name}
                className="px-3 py-1.5 text-xs font-medium bg-white/10 rounded-md flex items-center gap-1.5"
              >
                <CreditCard className="w-3.5 h-3.5 text-gold" />
                {name}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Shield className="w-5 h-5 text-green-400" />
            <span className="text-green-400 font-medium">SSL Secured</span>
            — 256-bit encryption
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>&copy; {new Date().getFullYear()} VoyageSelect. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white/70 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/70 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white/70 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
