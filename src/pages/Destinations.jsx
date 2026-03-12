import { useState, useMemo } from "react";
import { Star, Eye, SlidersHorizontal, X } from "lucide-react";
import { destinations } from "../data/content";

const climates = ["All", "Mediterranean", "Tropical", "Alpine", "Temperate", "Arid"];
const activities = ["All", "Relaxation", "Adventure", "Cultural"];
const priceRanges = [
  { label: "All Prices", min: 0, max: Infinity },
  { label: "Under $2,000", min: 0, max: 2000 },
  { label: "$2,000 – $3,000", min: 2000, max: 3000 },
  { label: "$3,000 – $4,000", min: 3000, max: 4000 },
  { label: "$4,000+", min: 4000, max: Infinity },
];

function DestinationCard({ d }) {
  const [showQuick, setShowQuick] = useState(false);

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 relative">
      {/* Image */}
      <div className="relative overflow-hidden h-56">
        <img
          src={d.image}
          alt={`${d.name} travel destination`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {d.limited && (
          <span className="absolute top-3 left-3 px-3 py-1 bg-red-500 text-white text-xs font-semibold rounded-full animate-pulse">
            Limited Availability
          </span>
        )}
        <button
          onClick={() => setShowQuick(true)}
          className="absolute bottom-3 right-3 px-4 py-2 bg-white/90 backdrop-blur-sm text-navy text-xs font-semibold rounded-lg opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-1.5 hover:bg-white"
        >
          <Eye className="w-3.5 h-3.5" /> Quick View
        </button>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-1 text-gold mb-2">
          <Star className="w-4 h-4 fill-gold" />
          <span className="text-sm font-medium">{d.rating}</span>
          <span className="text-xs text-gray-400 ml-1">({d.reviews})</span>
        </div>
        <h3 className="text-lg font-semibold text-navy mb-1">{d.name}</h3>
        <p className="text-sm text-gray-500 line-clamp-2 mb-3">{d.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-gold font-bold text-lg">
            ${d.price.toLocaleString()}
          </span>
          <div className="flex gap-2">
            <span className="text-xs bg-slate-bg text-gray-500 px-2 py-1 rounded-md">{d.climate}</span>
            <span className="text-xs bg-slate-bg text-gray-500 px-2 py-1 rounded-md">{d.activity}</span>
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      {showQuick && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 animate-fade-in">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowQuick(false)} />
          <div className="relative bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl animate-slide-up">
            <img
              src={d.image}
              alt={`${d.name} full preview`}
              className="w-full h-64 object-cover"
            />
            <button
              onClick={() => setShowQuick(false)}
              className="absolute top-3 right-3 p-1.5 bg-white/90 rounded-full hover:bg-white transition-colors"
              aria-label="Close quick view"
            >
              <X className="w-4 h-4 text-navy" />
            </button>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-2">
                <Star className="w-4 h-4 fill-gold text-gold" />
                <span className="text-sm font-medium text-navy">{d.rating}</span>
                <span className="text-xs text-gray-400">({d.reviews} reviews)</span>
                {d.limited && (
                  <span className="ml-auto text-xs bg-red-50 text-red-500 px-2 py-1 rounded-full font-medium">
                    Limited Availability
                  </span>
                )}
              </div>
              <h3 className="text-2xl font-serif font-bold text-navy mb-2">{d.name}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">{d.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-gold">
                  From ${d.price.toLocaleString()}
                </span>
                <button className="px-6 py-2.5 bg-gold text-navy font-semibold rounded-full hover:bg-gold-light transition-colors text-sm">
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function FilterSidebar({ filters, setFilters, mobileFilterOpen, setMobileFilterOpen }) {
  const content = (
    <div className="space-y-8">
      {/* Price Range */}
      <div>
        <h3 className="text-sm font-semibold text-navy uppercase tracking-wider mb-3">Price Range</h3>
        <div className="space-y-2">
          {priceRanges.map((pr) => (
            <label key={pr.label} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                name="price"
                checked={filters.price.label === pr.label}
                onChange={() => setFilters((f) => ({ ...f, price: pr }))}
                className="w-4 h-4 text-gold accent-gold"
              />
              <span className="text-sm text-gray-600 group-hover:text-navy transition-colors">
                {pr.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Activity Level */}
      <div>
        <h3 className="text-sm font-semibold text-navy uppercase tracking-wider mb-3">Activity</h3>
        <div className="space-y-2">
          {activities.map((a) => (
            <label key={a} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                name="activity"
                checked={filters.activity === a}
                onChange={() => setFilters((f) => ({ ...f, activity: a }))}
                className="w-4 h-4 text-gold accent-gold"
              />
              <span className="text-sm text-gray-600 group-hover:text-navy transition-colors">{a}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Climate */}
      <div>
        <h3 className="text-sm font-semibold text-navy uppercase tracking-wider mb-3">Climate</h3>
        <div className="space-y-2">
          {climates.map((c) => (
            <label key={c} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                name="climate"
                checked={filters.climate === c}
                onChange={() => setFilters((f) => ({ ...f, climate: c }))}
                className="w-4 h-4 text-gold accent-gold"
              />
              <span className="text-sm text-gray-600 group-hover:text-navy transition-colors">{c}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Reset */}
      <button
        onClick={() =>
          setFilters({ price: priceRanges[0], activity: "All", climate: "All" })
        }
        className="w-full py-2 text-sm font-medium text-navy border border-navy/20 rounded-lg hover:bg-navy hover:text-white transition-colors"
      >
        Reset Filters
      </button>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0">
        <div className="sticky top-28 bg-white rounded-2xl p-6 shadow-sm border border-slate-border">
          <h2 className="text-lg font-semibold text-navy mb-6 flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-gold" /> Filters
          </h2>
          {content}
        </div>
      </aside>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-[80] lg:hidden animate-fade-in">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileFilterOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-80 bg-white p-6 pt-8 overflow-y-auto shadow-2xl animate-slide-up">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-navy flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5 text-gold" /> Filters
              </h2>
              <button onClick={() => setMobileFilterOpen(false)} aria-label="Close filters">
                <X className="w-5 h-5 text-gray-400 hover:text-navy" />
              </button>
            </div>
            {content}
          </div>
        </div>
      )}
    </>
  );
}

export default function Destinations() {
  const [filters, setFilters] = useState({
    price: priceRanges[0],
    activity: "All",
    climate: "All",
  });
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const filtered = useMemo(() => {
    return destinations.filter((d) => {
      if (d.price < filters.price.min || d.price > filters.price.max) return false;
      if (filters.activity !== "All" && d.activity !== filters.activity) return false;
      if (filters.climate !== "All" && d.climate !== filters.climate) return false;
      return true;
    });
  }, [filters]);

  return (
    <main className="pt-24 pb-20 bg-slate-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <header className="text-center mb-12">
          <p className="text-gold font-medium tracking-[0.2em] uppercase text-sm mb-3">
            Explore the World
          </p>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-navy mb-4">
            Our Destinations
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Browse our curated collection of extraordinary destinations. Filter by your
            preferences to find your perfect getaway.
          </p>
        </header>

        {/* Mobile filter toggle */}
        <div className="lg:hidden mb-6 flex justify-between items-center">
          <p className="text-sm text-gray-500">{filtered.length} destination{filtered.length !== 1 ? "s" : ""}</p>
          <button
            onClick={() => setMobileFilterOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-border rounded-lg text-sm font-medium text-navy hover:border-gold transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </button>
        </div>

        <div className="flex gap-8">
          <FilterSidebar
            filters={filters}
            setFilters={setFilters}
            mobileFilterOpen={mobileFilterOpen}
            setMobileFilterOpen={setMobileFilterOpen}
          />

          {/* Grid */}
          <div className="flex-1">
            <div className="hidden lg:flex justify-between items-center mb-6">
              <p className="text-sm text-gray-500">{filtered.length} destination{filtered.length !== 1 ? "s" : ""}</p>
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-400 text-lg">No destinations match your filters.</p>
                <button
                  onClick={() =>
                    setFilters({ price: priceRanges[0], activity: "All", climate: "All" })
                  }
                  className="mt-4 text-gold font-medium hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((d) => (
                  <DestinationCard key={d.id} d={d} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
