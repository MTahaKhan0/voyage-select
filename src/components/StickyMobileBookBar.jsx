import { Link } from "react-router-dom";
import { CalendarDays } from "lucide-react";

export default function StickyMobileBookBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-navy/95 backdrop-blur-md border-t border-white/10 px-4 py-3">
      <Link
        to="/destinations"
        className="flex items-center justify-center gap-2 w-full py-3 bg-gold text-navy font-semibold rounded-full hover:bg-gold-light transition-colors text-sm"
      >
        <CalendarDays className="w-4 h-4" />
        Book Your Voyage
      </Link>
    </div>
  );
}
