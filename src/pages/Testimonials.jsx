import { useState, useMemo } from "react";
import { Star, BadgeCheck, Filter } from "lucide-react";
import { testimonials } from "../data/content";

const allDestinations = ["All Destinations", ...new Set(testimonials.map((t) => t.destination))];

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`w-4 h-4 ${n <= rating ? "fill-gold text-gold" : "text-gray-200"}`}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [filter, setFilter] = useState("All Destinations");

  const filtered = useMemo(() => {
    if (filter === "All Destinations") return testimonials;
    return testimonials.filter((t) => t.destination === filter);
  }, [filter]);

  return (
    <main className="pt-24 pb-20 bg-slate-bg min-h-screen">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <header className="text-center mb-12">
          <p className="text-gold font-medium tracking-[0.2em] uppercase text-sm mb-3">
            Real Experiences
          </p>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-navy mb-4">
            Traveler Stories
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Don't take our word for it — hear from the travelers who've experienced
            VoyageSelect firsthand.
          </p>
        </header>

        {/* Filter */}
        <div className="flex items-center justify-center gap-3 mb-10 flex-wrap">
          <Filter className="w-4 h-4 text-gold" />
          {allDestinations.map((dest) => (
            <button
              key={dest}
              onClick={() => setFilter(dest)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                filter === dest
                  ? "bg-navy text-white border-navy"
                  : "bg-white text-gray-600 border-slate-border hover:border-gold hover:text-gold"
              }`}
            >
              {dest}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow duration-300 border border-slate-border flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={t.avatar}
                  alt={`${t.name} profile photo`}
                  loading="lazy"
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-gold/20"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-semibold text-navy truncate">
                      {t.name}
                    </span>
                    {t.verified && (
                      <BadgeCheck className="w-4 h-4 text-blue-500 shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-gray-400">{t.destination}</p>
                </div>
              </div>

              {/* Rating */}
              <StarRating rating={t.rating} />

              {/* Text */}
              <p className="text-gray-600 text-sm leading-relaxed mt-4 flex-1">
                "{t.text}"
              </p>

              {/* Verified Badge */}
              {t.verified && (
                <div className="mt-4 pt-3 border-t border-slate-border">
                  <span className="text-xs text-green-600 font-medium flex items-center gap-1">
                    <BadgeCheck className="w-3.5 h-3.5" /> Verified VoyageSelect Traveler
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">No stories found for this destination.</p>
            <button
              onClick={() => setFilter("All Destinations")}
              className="mt-3 text-gold font-medium hover:underline"
            >
              Show all stories
            </button>
          </div>
        )}

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: "4,500+", label: "Happy Travelers" },
            { value: "4.9", label: "Average Rating" },
            { value: "60+", label: "Destinations" },
            { value: "98%", label: "Would Book Again" },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-border">
              <p className="text-3xl font-serif font-bold text-gold">{stat.value}</p>
              <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
