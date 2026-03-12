import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Clock,
  User,
  Tag,
  ArrowLeft,
  Share2,
  Facebook,
  Twitter,
  Linkedin,
  BookOpen,
  Download,
  ChevronRight,
  List,
} from "lucide-react";
import { blogPosts, popularPosts } from "../data/content";

/* ─── Lead Magnet Sidebar Widget ─── */
function LeadMagnet() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-navy rounded-2xl p-6 text-white">
      <Download className="w-8 h-8 text-gold mb-3" />
      <h3 className="font-serif font-bold text-lg mb-2">
        Free 2026 Packing Guide
      </h3>
      <p className="text-white/60 text-sm mb-4 leading-relaxed">
        Download our expert-curated packing checklist for every destination type
        — from tropical beaches to alpine lodges.
      </p>
      {!submitted ? (
        <form onSubmit={handleSubmit} className="space-y-2">
          <input
            type="email"
            required
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-sm placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-gold/50"
          />
          <button
            type="submit"
            className="w-full py-2.5 bg-gold text-navy font-semibold rounded-lg text-sm hover:bg-gold-light transition-colors"
          >
            Download Free Guide
          </button>
        </form>
      ) : (
        <p className="text-gold text-sm font-medium">
          ✓ Check your inbox! Guide on the way.
        </p>
      )}
    </div>
  );
}

/* ─── Blog List Page ─── */
function BlogList() {
  return (
    <main className="pt-24 pb-20 bg-slate-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <header className="text-center mb-12">
          <p className="text-gold font-medium tracking-[0.2em] uppercase text-sm mb-3">
            Travel Journal
          </p>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-navy mb-4">
            The VoyageSelect Blog
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Expert insights, destination guides, and travel tips from our team of
            seasoned globetrotters.
          </p>
        </header>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Main Content */}
          <div className="flex-1 space-y-8">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 group"
              >
                <Link to={`/blog/${post.id}`} className="flex flex-col sm:flex-row">
                  <div className="sm:w-72 shrink-0 relative overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-48 sm:h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex flex-col justify-center">
                    <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
                      <span className="flex items-center gap-1">
                        <Tag className="w-3 h-3" /> {post.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {post.readTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" /> {post.author}
                      </span>
                    </div>
                    <h2 className="text-xl font-serif font-bold text-navy mb-2 group-hover:text-gold transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
                      {post.excerpt}
                    </p>
                    <span className="mt-4 text-gold text-sm font-medium flex items-center gap-1">
                      Read More <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>

          {/* Sidebar */}
          <aside className="w-full lg:w-80 shrink-0 space-y-8">
            {/* Popular Posts */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-border">
              <h3 className="text-sm font-semibold text-navy uppercase tracking-wider mb-4 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-gold" /> Popular Posts
              </h3>
              <ul className="space-y-3">
                {popularPosts.map((p, i) => (
                  <li key={p.id}>
                    <Link
                      to={`/blog/${p.id}`}
                      className="flex items-start gap-3 group/item"
                    >
                      <span className="text-2xl font-serif font-bold text-gold/40 group-hover/item:text-gold transition-colors leading-none">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-navy group-hover/item:text-gold transition-colors leading-snug">
                          {p.title}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">{p.views} views</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Lead Magnet */}
            <LeadMagnet />
          </aside>
        </div>
      </div>
    </main>
  );
}

/* ─── Blog Post Detail Page ─── */
function BlogPost() {
  const { id } = useParams();
  const post = blogPosts.find((p) => p.id === Number(id));

  if (!post) {
    return (
      <main className="pt-32 pb-20 text-center min-h-screen bg-slate-bg">
        <h1 className="text-2xl font-serif font-bold text-navy mb-4">Post Not Found</h1>
        <Link to="/blog" className="text-gold font-medium hover:underline">
          ← Back to Blog
        </Link>
      </main>
    );
  }

  // Extract headings for table of contents
  const headings = post.content
    .split("\n")
    .filter((line) => line.startsWith("## "))
    .map((line) => ({
      text: line.replace(/^#{2,}\s/, ""),
      id: line
        .replace(/^#{2,}\s/, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-"),
    }));

  // Convert markdown-ish content to HTML-safe JSX
  const renderContent = () => {
    const lines = post.content.split("\n");
    const elements = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      if (line.startsWith("## ")) {
        const text = line.replace("## ", "");
        const headingId = text.toLowerCase().replace(/[^a-z0-9]+/g, "-");
        elements.push(
          <h2
            key={i}
            id={headingId}
            className="text-2xl font-serif font-bold text-navy mt-10 mb-4"
          >
            {text}
          </h2>
        );
      } else if (line.startsWith("### ")) {
        elements.push(
          <h3 key={i} className="text-lg font-semibold text-navy mt-6 mb-3">
            {line.replace("### ", "")}
          </h3>
        );
      } else if (line.startsWith("> ")) {
        elements.push(
          <blockquote
            key={i}
            className="border-l-4 border-gold pl-4 italic text-gray-500 my-6"
          >
            {line.replace("> ", "")}
          </blockquote>
        );
      } else if (line.trim() === "") {
        // skip
      } else {
        elements.push(
          <p key={i} className="text-gray-600 leading-relaxed mb-4">
            {line}
          </p>
        );
      }
      i++;
    }
    return elements;
  };

  return (
    <main className="pt-24 pb-20 bg-slate-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumb */}
        <Link
          to="/blog"
          className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-gold transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Article */}
          <article className="flex-1 bg-white rounded-2xl shadow-sm overflow-hidden">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-64 sm:h-80 object-cover"
              loading="lazy"
            />
            <div className="p-6 sm:p-10">
              {/* Meta */}
              <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400 mb-4">
                <span className="px-2 py-1 bg-gold/10 text-gold rounded-md font-medium">
                  {post.category}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {post.readTime}
                </span>
                <span>{post.date}</span>
                <span className="flex items-center gap-1">
                  <User className="w-3 h-3" /> {post.author}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-serif font-bold text-navy mb-6 leading-tight">
                {post.title}
              </h1>

              {/* Table of Contents */}
              {headings.length > 0 && (
                <nav className="bg-slate-bg rounded-xl p-5 mb-8 border border-slate-border">
                  <h2 className="text-sm font-semibold text-navy uppercase tracking-wider mb-3 flex items-center gap-2">
                    <List className="w-4 h-4 text-gold" /> Table of Contents
                  </h2>
                  <ol className="space-y-1.5">
                    {headings.map((h, idx) => (
                      <li key={idx}>
                        <a
                          href={`#${h.id}`}
                          className="text-sm text-gray-500 hover:text-gold transition-colors flex items-center gap-2"
                        >
                          <span className="text-gold/50 text-xs">{String(idx + 1).padStart(2, "0")}</span>
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}

              {/* Content */}
              <div className="prose-voyage">{renderContent()}</div>

              {/* Share Buttons */}
              <div className="mt-10 pt-6 border-t border-slate-border">
                <p className="text-sm font-semibold text-navy mb-3 flex items-center gap-2">
                  <Share2 className="w-4 h-4 text-gold" /> Share this article
                </p>
                <div className="flex gap-2">
                  {[
                    { icon: Facebook, label: "Facebook", color: "hover:bg-blue-50 hover:text-blue-600" },
                    { icon: Twitter, label: "Twitter", color: "hover:bg-sky-50 hover:text-sky-500" },
                    { icon: Linkedin, label: "LinkedIn", color: "hover:bg-blue-50 hover:text-blue-700" },
                  ].map(({ icon: Icon, label, color }) => (
                    <button
                      key={label}
                      aria-label={`Share on ${label}`}
                      className={`p-2.5 rounded-lg border border-slate-border text-gray-400 transition-colors ${color}`}
                    >
                      <Icon className="w-4 h-4" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="w-full lg:w-80 shrink-0 space-y-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-border">
              <h3 className="text-sm font-semibold text-navy uppercase tracking-wider mb-4 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-gold" /> Popular Posts
              </h3>
              <ul className="space-y-3">
                {popularPosts.map((p, i) => (
                  <li key={p.id}>
                    <Link
                      to={`/blog/${p.id}`}
                      className="flex items-start gap-3 group/item"
                    >
                      <span className="text-2xl font-serif font-bold text-gold/40 group-hover/item:text-gold transition-colors leading-none">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-navy group-hover/item:text-gold transition-colors leading-snug">
                          {p.title}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">{p.views} views</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <LeadMagnet />
          </aside>
        </div>
      </div>
    </main>
  );
}

/* ─── Blog Router ─── */
export default function Blog() {
  return <BlogList />;
}

export { BlogPost };
