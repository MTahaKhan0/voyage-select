import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  MapPin,
  CalendarDays,
  Users,
  Star,
  Gem,
  Headphones,
  BadgeCheck,
  ArrowRight,
} from "lucide-react";
import { destinations } from "../data/content";

/* ─── Hero Section ─── */
function Hero() {
  const [dest, setDest] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("2");

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=80"
          alt="Turquoise ocean with white sand beach at sunset"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/50 to-navy/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 text-center pt-28 pb-20">
        <p className="text-gold font-medium tracking-[0.25em] uppercase text-sm mb-4 animate-fade-in-up">
          Luxury Travel, Curated for You
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-serif font-bold text-white leading-tight mb-6 animate-fade-in-up">
          Discover the World's <br className="hidden sm:block" />
          Most <span className="text-gold">Extraordinary</span> Places
        </h1>
        <p className="text-white/70 text-lg max-w-2xl mx-auto mb-10 animate-fade-in-up">
          Handpicked destinations, bespoke itineraries, and white-glove service — because
          you deserve more than an ordinary vacation.
        </p>

        {/* Search Widget */}
        <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-4 sm:p-6 max-w-3xl mx-auto animate-fade-in-up">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" />
              <input
                type="text"
                placeholder="Where to?"
                value={dest}
                onChange={(e) => setDest(e.target.value)}
                className="w-full pl-10 pr-3 py-3 text-sm text-navy bg-slate-bg rounded-lg border border-slate-border focus:outline-none focus:ring-2 focus:ring-gold/40"
              />
            </div>
            <div className="relative">
              <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full pl-10 pr-3 py-3 text-sm text-navy bg-slate-bg rounded-lg border border-slate-border focus:outline-none focus:ring-2 focus:ring-gold/40"
              />
            </div>
            <div className="relative">
              <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" />
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full pl-10 pr-3 py-3 text-sm text-navy bg-slate-bg rounded-lg border border-slate-border focus:outline-none focus:ring-2 focus:ring-gold/40 appearance-none"
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>
                    {n} Guest{n > 1 ? "s" : ""}
                  </option>
                ))}
              </select>
            </div>
            <Link
              to="/destinations"
              className="flex items-center justify-center gap-2 bg-gold text-navy font-semibold rounded-lg hover:bg-gold-light transition-colors py-3 text-sm"
            >
              <Search className="w-4 h-4" />
              Search
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/60 rounded-full" />
        </div>
      </div>
    </section>
  );
}

/* ─── USP / "Why Us" Section ─── */
function WhyUs() {
  const usps = [
    {
      icon: Gem,
      title: "Handpicked Stays",
      desc: "Every hotel, villa, and resort is personally vetted by our team of travel experts for quality and authenticity.",
    },
    {
      icon: Headphones,
      title: "24/7 Concierge",
      desc: "From midnight flight changes to last-minute dinner reservations, our concierge team is always one message away.",
    },
    {
      icon: BadgeCheck,
      title: "Zero Hidden Fees",
      desc: "Transparent pricing from the start. The price you see is the price you pay — no surprises, ever.",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-gold font-medium tracking-[0.2em] uppercase text-sm text-center mb-3">
          Why Travelers Choose Us
        </p>
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy text-center mb-16">
          Travel That Revolves Around You
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {usps.map((usp) => (
            <div
              key={usp.title}
              className="text-center group"
            >
              <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-gold/20 transition-colors">
                <usp.icon className="w-7 h-7 text-gold" />
              </div>
              <h3 className="text-lg font-semibold text-navy mb-3">{usp.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{usp.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Featured Destinations ─── */
function FeaturedDestinations() {
  const featured = destinations.slice(0, 3);

  return (
    <section className="py-24 bg-slate-bg">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-gold font-medium tracking-[0.2em] uppercase text-sm text-center mb-3">
          Editor's Picks
        </p>
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy text-center mb-16">
          Featured Destinations
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((d) => (
            <Link
              to="/destinations"
              key={d.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative overflow-hidden h-64">
                <img
                  src={d.image}
                  alt={`${d.name} travel destination`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {d.limited && (
                  <span className="absolute top-3 right-3 px-3 py-1 bg-red-500 text-white text-xs font-semibold rounded-full">
                    Limited Availability
                  </span>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-center gap-1 text-gold mb-2">
                  <Star className="w-4 h-4 fill-gold" />
                  <span className="text-sm font-medium">{d.rating}</span>
                  <span className="text-xs text-gray-400 ml-1">({d.reviews} reviews)</span>
                </div>
                <h3 className="text-lg font-semibold text-navy mb-1">{d.name}</h3>
                <p className="text-sm text-gray-500 line-clamp-2 mb-3">{d.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-gold font-bold">From ${d.price.toLocaleString()}</span>
                  <span className="text-sm text-navy font-medium group-hover:text-gold transition-colors flex items-center gap-1">
                    Explore <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 px-8 py-3 bg-navy text-white font-semibold rounded-full hover:bg-navy-light transition-colors"
          >
            View All Destinations <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Social Proof Strip ─── */
function SocialProof() {
  const logos = [
    "Forbes",
    "Travel+Leisure",
    "Condé Nast Traveler",
    "The New York Times",
    "National Geographic",
    "Departures",
    "Robb Report",
    "AFAR Magazine",
  ];

  return (
    <section className="py-10 bg-white border-y border-slate-border overflow-hidden">
      <p className="text-center text-xs font-medium tracking-[0.2em] uppercase text-gray-400 mb-6">
        As Featured In
      </p>
      <div className="relative w-full overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...logos, ...logos].map((name, i) => (
            <span
              key={i}
              className="mx-10 text-lg font-serif font-semibold text-gray-300 hover:text-navy transition-colors duration-300 cursor-default select-none"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA Section ─── */
function CtaSection() {
  return (
    <section className="relative py-28 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1920&q=80"
          alt="Aerial view of pristine coastline with emerald water"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-navy/80" />
      </div>
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white mb-6">
          Ready to Start Your <span className="text-gold">Next Adventure</span>?
        </h2>
        <p className="text-white/70 text-lg mb-8">
          Let our experts design a bespoke journey just for you. No templates — just
          unforgettable experiences tailored to your dreams.
        </p>
        <Link
          to="/destinations"
          className="inline-flex items-center gap-2 px-8 py-4 bg-gold text-navy font-semibold rounded-full text-lg hover:bg-gold-light transition-colors"
        >
          Start Planning <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </section>
  );
}

/* ─── Home Page ─── */
export default function Home() {
  return (
    <main>
      <Hero />
      <WhyUs />
      <FeaturedDestinations />
      <SocialProof />
      <CtaSection />
    </main>
  );
}
