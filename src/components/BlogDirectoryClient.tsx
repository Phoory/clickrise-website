"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Search,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import {
  allBlogTags,
  blogCategories,
  blogPosts,
} from "@/data/blog";
import { getWhatsAppUrl, siteConfig } from "@/data/site-config";

const POSTS_PER_PAGE = 6;

export function BlogDirectoryClient() {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"latest" | "oldest">("latest");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedTag, setSelectedTag] = useState<string>("all");
  const [page, setPage] = useState(1);

  const filteredPosts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = blogPosts.filter((post) => {
      if (selectedCategory !== "all" && post.category !== selectedCategory) {
        return false;
      }
      if (selectedTag !== "all" && !post.tags.includes(selectedTag)) {
        return false;
      }
      if (q) {
        const hay = `${post.title} ${post.excerpt} ${post.category} ${post.tags.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "oldest") {
      return [...list].reverse();
    }
    return list;
  }, [search, sortBy, selectedCategory, selectedTag]);

  const featuredPost = filteredPosts.find((p) => p.featured) ?? filteredPosts[0];
  const gridPosts = filteredPosts.filter((p) => p.slug !== featuredPost?.slug);
  const totalPages = Math.max(1, Math.ceil(gridPosts.length / POSTS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const visibleGridPosts = gridPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  return (
    <>
      <section className="site-container py-12 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_320px] lg:items-start">
          {/* Main Column */}
          <div className="space-y-8">
            {/* Search & Filters Card */}
            <div className="rounded-2xl border border-border bg-surface p-5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  type="search"
                  placeholder="Search articles..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  className="w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-4 text-sm text-foreground focus:border-accent focus:outline-none"
                />
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-[0.65rem] font-bold uppercase tracking-wider text-muted">
                    Sort By
                  </label>
                  <select
                    value={sortBy}
                    onChange={(e) =>
                      setSortBy(e.target.value as "latest" | "oldest")
                    }
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs font-medium text-foreground focus:border-accent focus:outline-none"
                  >
                    <option value="latest">Latest First</option>
                    <option value="oldest">Oldest First</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-[0.65rem] font-bold uppercase tracking-wider text-muted">
                    Category
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => {
                      setSelectedCategory(e.target.value);
                      setPage(1);
                    }}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs font-medium text-foreground focus:border-accent focus:outline-none"
                  >
                    <option value="all">All Categories</option>
                    {blogCategories.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-[0.65rem] font-bold uppercase tracking-wider text-muted">
                    Tag
                  </label>
                  <select
                    value={selectedTag}
                    onChange={(e) => {
                      setSelectedTag(e.target.value);
                      setPage(1);
                    }}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs font-medium text-foreground focus:border-accent focus:outline-none"
                  >
                    <option value="all">All Tags</option>
                    {allBlogTags.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between text-[0.7rem] text-muted">
                <span>
                  Showing {filteredPosts.length} of {blogPosts.length} articles
                </span>
                <span>
                  Page {currentPage} of {totalPages}
                </span>
              </div>
            </div>

            {/* Featured Article Card */}
            {featuredPost && (
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="group block rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 sm:p-8"
              >
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-accent px-2.5 py-0.5 text-[0.62rem] font-extrabold uppercase tracking-wider text-white">
                    Featured
                  </span>
                  <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-[0.62rem] font-bold text-accent">
                    {featuredPost.category}
                  </span>
                </div>

                <h2 className="text-2xl font-extrabold tracking-tight text-foreground transition-colors group-hover:text-accent sm:text-3xl">
                  {featuredPost.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-foreground-soft">
                  {featuredPost.excerpt}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-muted">
                  <span>{featuredPost.date}</span>
                  <span>{siteConfig.brandName}</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {featuredPost.readTime}
                  </span>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-accent">
                  Read Full Article
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            )}

            {/* 3-Column Post Grid */}
            {visibleGridPosts.length > 0 ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {visibleGridPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group relative flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50"
                  >
                    <div>
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-[0.6rem] font-bold text-accent">
                          {post.category}
                        </span>
                        {post.isNew && (
                          <span className="rounded-full bg-accent px-2 py-0.5 text-[0.58rem] font-extrabold uppercase text-white">
                            New
                          </span>
                        )}
                      </div>

                      <h3 className="line-clamp-2 text-base font-bold leading-snug text-foreground transition-colors group-hover:text-accent">
                        {post.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-xs leading-5 text-foreground-soft">
                        {post.excerpt}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {post.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-surface-soft px-2 py-0.5 text-[0.6rem] text-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 border-t border-border pt-3">
                      <div className="flex items-center justify-between text-[0.65rem] text-muted">
                        <span>{post.date}</span>
                        <span>{post.readTime}</span>
                      </div>
                      <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-accent">
                        Read More
                        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-border bg-surface p-10 text-center">
                <p className="text-sm font-semibold text-foreground">
                  No articles match those filters.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setSelectedCategory("all");
                    setSelectedTag("all");
                    setPage(1);
                  }}
                  className="mt-3 text-xs font-bold text-accent underline cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 pt-4">
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted disabled:opacity-40 cursor-pointer"
                >
                  ← Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setPage(num)}
                      className={`h-8 w-8 rounded-lg text-xs font-bold cursor-pointer ${
                        num === currentPage
                          ? "bg-accent text-white"
                          : "border border-border bg-surface text-foreground-soft hover:border-accent"
                      }`}
                    >
                      {num}
                    </button>
                  )
                )}
                <button
                  type="button"
                  disabled={currentPage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted disabled:opacity-40 cursor-pointer"
                >
                  Next →
                </button>
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-6">
            {/* Categories */}
            <div className="rounded-2xl border border-border bg-surface p-5">
              <h3 className="mb-4 text-sm font-extrabold text-foreground">
                Categories
              </h3>
              <ul className="space-y-2">
                {blogCategories.map((cat) => (
                  <li key={cat.name}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCategory(
                          selectedCategory === cat.name ? "all" : cat.name
                        );
                        setPage(1);
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        selectedCategory === cat.name
                          ? "bg-accent-soft text-accent font-bold"
                          : "text-foreground-soft hover:bg-surface-soft hover:text-accent"
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span className="rounded-full bg-surface-soft px-2 py-0.5 text-[0.65rem] text-muted">
                        {cat.count}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Latest Posts */}
            <div className="rounded-2xl border border-border bg-surface p-5">
              <h3 className="mb-4 text-sm font-extrabold text-foreground">
                Latest Posts
              </h3>
              <ul className="space-y-4">
                {blogPosts.slice(0, 4).map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/blog/${p.slug}`}
                      className="group block"
                    >
                      <p className="line-clamp-2 text-xs font-bold leading-snug text-foreground transition-colors group-hover:text-accent">
                        {p.title}
                      </p>
                      <p className="mt-1 text-[0.65rem] text-muted">{p.date}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Mini CTA Card */}
            <div className="rounded-2xl border border-border bg-surface-soft p-5">
              <p className="site-eyebrow mb-2">Have a project in mind?</p>
              <h3 className="text-lg font-extrabold tracking-tight text-foreground">
                Let&apos;s make your next move clearer.
              </h3>
              <p className="mt-2 text-xs leading-5 text-foreground-soft">
                Talk to our team about your website, reels, content or digital
                marketing plans in Noida &amp; Delhi NCR.
              </p>
              <Link
                href="/free-consultation"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-accent hover:text-accent-strong"
              >
                Book a consultation ↗
              </Link>
            </div>

            {/* Popular Tags */}
            <div className="rounded-2xl border border-border bg-surface p-5">
              <h3 className="mb-3 text-sm font-extrabold text-foreground">
                Popular Tags
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {allBlogTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      setSelectedTag(selectedTag === tag ? "all" : tag);
                      setPage(1);
                    }}
                    className={`rounded-md px-2.5 py-1 text-[0.65rem] font-medium transition-colors cursor-pointer ${
                      selectedTag === tag
                        ? "bg-accent text-white"
                        : "bg-surface-soft text-muted hover:text-foreground"
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Follow Us */}
            <div className="rounded-2xl border border-border bg-surface p-5">
              <h3 className="mb-3 text-sm font-extrabold text-foreground">
                Follow Us
              </h3>
              <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                <a
                  href={siteConfig.socials.facebook || "/contact"}
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-border bg-surface-raised py-2 text-foreground-soft hover:border-accent hover:text-accent"
                >
                  <Facebook className="h-3.5 w-3.5" />
                  Facebook
                </a>
                <a
                  href={siteConfig.socials.instagram || "/contact"}
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-border bg-surface-raised py-2 text-foreground-soft hover:border-accent hover:text-accent"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  Instagram
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-border bg-surface-raised py-2 text-foreground-soft hover:border-[#25D366] hover:text-[#25D366]"
                >
                  <FaWhatsapp className="h-3.5 w-3.5 text-[#25D366]" />
                  WhatsApp
                </a>
                <a
                  href={siteConfig.socials.linkedin || "/contact"}
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-border bg-surface-raised py-2 text-foreground-soft hover:border-accent hover:text-accent"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Bottom Split CTA Band (Observed in Video 2) */}
      <section className="border-t border-border bg-surface py-16 sm:py-20">
        <div className="site-container max-w-4xl text-center">
          <p className="site-eyebrow mb-4">Let&apos;s work together</p>
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Ready to Grow Your Business?
          </h2>
          <p className="mt-3 text-sm text-foreground-soft">
            Let&apos;s discuss how we can help you achieve your digital goals. Free
            consultation · No obligations · Quick response.
          </p>

          <div className="mt-9 grid gap-5 text-left sm:grid-cols-2">
            <Link
              href="/free-consultation"
              className="group rounded-2xl bg-accent p-7 text-white shadow-xl transition-transform hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-extrabold">Get Free Quote</h3>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </div>
              <p className="mt-2 text-xs leading-5 text-white/90">
                Tell us about your project and we&apos;ll prepare a custom scope &amp;
                roadmap for your Noida / Delhi NCR brand.
              </p>
              <p className="mt-4 text-xs font-bold">No commitment required</p>
            </Link>

            <a
              href={siteConfig.phoneHref}
              className="group rounded-2xl border border-border bg-background p-7 text-foreground transition-all hover:-translate-y-1 hover:border-accent"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-extrabold">Call Us Now</h3>
                <Phone className="h-5 w-5 text-accent" />
              </div>
              <p className="mt-2 text-xs leading-5 text-foreground-soft">
                Speak directly with our team for immediate answers on timelines,
                shoots and retainers.
              </p>
              <p className="mt-4 text-xs font-extrabold text-accent">
                {siteConfig.phoneDisplay}
              </p>
            </a>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#20BA5A]"
            >
              <FaWhatsapp className="h-4 w-4" />
              WhatsApp Chat
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-xs font-bold text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <Mail className="h-3.5 w-3.5 text-accent" />
              Email Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
