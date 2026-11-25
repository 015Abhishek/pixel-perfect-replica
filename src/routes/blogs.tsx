import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  CalendarDays,
  Clock3,
  BookOpen,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Search,
  X,
  Share2,
  HeartHandshake,
  ShieldCheck,
  User,
} from "lucide-react";
import { PageIntro, CallToAction } from "@/components/khwaish-sections";
import { Button } from "@/components/ui/button";
import { blogPosts, type BlogPost, pageHead } from "@/lib/khwaish";

export const Route = createFileRoute("/blogs")({
  head: () =>
    pageHead(
      "De-Addiction & Recovery Blogs",
      "Educational guidance, medical insights, and practical family resources on addiction recovery, mental health, and rehabilitation from Khwaish Foundation.",
    ),
  component: BlogsPage,
});

function BlogsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [readingArticle, setReadingArticle] = useState<BlogPost | null>(null);

  const categories = [
    "All",
    "Clinical Insights",
    "Family Support",
    "Recovery Guide",
    "Mental Health",
  ];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = activeCategory === "All" || post.category === activeCategory;
    const matchesSearch =
      searchQuery.trim() === "" ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <PageIntro
        label="Knowledge & Guidance"
        title="Insights, Science & Realities of De-Addiction"
        text="Explore compassionate, evidence-based articles on addiction science, rehabilitation processes, and family support strategies from the clinical team at Khwaish Foundation."
      />

      <section className="section section-white blogs-section">
        <div className="site-container">
          {/* Top Filter and Search Bar */}
          <div className="blogs-toolbar">
            <div className="blogs-filter-pills">
              {categories.map((cat) => (
                <button
                  type="button"
                  key={cat}
                  className={`blog-filter-btn ${activeCategory === cat ? "active" : ""}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                  {cat === "All" ? ` (${blogPosts.length})` : ""}
                </button>
              ))}
            </div>

            <div className="blogs-search-box">
              <Search size={16} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search topics, guidance..."
                aria-label="Search blog articles"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear-btn"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          {/* Blog Cards Grid */}
          <div className="blogs-grid">
            {filteredPosts.map((post) => (
              <article className="blog-card" key={post.slug}>
                <div
                  className="blog-card-media"
                  onClick={() => setReadingArticle(post)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      setReadingArticle(post);
                    }
                  }}
                  aria-label={`Read article: ${post.title}`}
                >
                  <img src={post.image} alt={post.title} loading="lazy" />
                  <span className="blog-card-category">{post.category}</span>
                </div>

                <div className="blog-card-body">
                  <div className="blog-meta-row">
                    <span className="blog-meta-item">
                      <Clock3 size={13} />
                      {post.readTime}
                    </span>
                    <span className="blog-meta-item">
                      <CalendarDays size={13} />
                      {post.date}
                    </span>
                  </div>

                  <h3
                    className="blog-card-title"
                    onClick={() => setReadingArticle(post)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        setReadingArticle(post);
                      }
                    }}
                  >
                    {post.title}
                  </h3>

                  <p className="blog-card-excerpt">{post.excerpt}</p>

                  <div className="blog-card-footer">
                    <span className="blog-author-tag">By {post.author}</span>
                    <button
                      type="button"
                      className="blog-read-link"
                      onClick={() => setReadingArticle(post)}
                    >
                      Read Guide
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="blogs-empty-state">
              <BookOpen size={36} />
              <h3>No articles found</h3>
              <p>Try selecting another category or clearing your search term.</p>
              <Button
                variant="outline"
                onClick={() => {
                  setActiveCategory("All");
                  setSearchQuery("");
                }}
              >
                Reset Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Reader Modal / Drawer when an article is opened */}
      {readingArticle && (
        <div
          className="blog-modal-backdrop"
          onClick={() => setReadingArticle(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="blog-modal-container"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="blog-modal-header">
              <div className="blog-meta-row">
                <span className="blog-cat-tag">{readingArticle.category}</span>
                <span className="blog-meta-item">
                  <Clock3 size={13} />
                  {readingArticle.readTime}
                </span>
                <span className="blog-meta-item">
                  <CalendarDays size={13} />
                  {readingArticle.date}
                </span>
              </div>
              <button
                type="button"
                className="blog-modal-close"
                onClick={() => setReadingArticle(null)}
                aria-label="Close article modal"
              >
                <X size={20} />
              </button>
            </div>

            <div className="blog-modal-scroll">
              <h2 className="blog-modal-title">{readingArticle.title}</h2>
              <div className="blog-modal-author-row">
                <div className="blog-author-avatar">
                  <User size={16} />
                </div>
                <div>
                  <strong>{readingArticle.author}</strong>
                  <span>Khwaish Foundation · Ahmedabad</span>
                </div>
              </div>

              <div className="blog-modal-image">
                <img src={readingArticle.image} alt={readingArticle.title} />
              </div>

              <div className="blog-modal-takeaways">
                <h4>
                  <CheckCircle2 size={18} />
                  Key Clinical & Recovery Takeaways
                </h4>
                <ul>
                  {readingArticle.keyTakeaways.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              </div>

              <div className="blog-modal-paragraphs">
                {readingArticle.content.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="blog-modal-consult-box">
                <HeartHandshake size={24} />
                <div>
                  <h4>Need guidance for yourself or a family member?</h4>
                  <p>
                    Our clinical team is available 24/7 to provide confidential guidance in Gujarati,
                    Hindi & English.
                  </p>
                </div>
                <Button variant="help" asChild>
                  <Link to="/contact">
                    Get Free Consultation
                    <ArrowUpRight size={16} />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <CallToAction />
    </>
  );
}
