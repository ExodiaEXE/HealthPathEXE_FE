"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import blogApi from "@/lib/api/blogApi";
import { Blog as BlogType, BlogCategory } from "@/schema/blog";

// Category fallback emojis and accent colors for card visualization
const getCategoryMeta = (categoryName: string) => {
  const name = categoryName.toLowerCase();
  if (name.includes("dinh dưỡng") || name.includes("ăn uống") || name.includes("nutrition")) {
    return { accent: "var(--hp-primary)" };
  }
  if (name.includes("luyện tập") || name.includes("thể thao") || name.includes("luyện") || name.includes("fitness")) {
    return { accent: "var(--hp-accent)" };
  }
  if (name.includes("Sức khỏe tinh thần") || name.includes("stress") || name.includes("thiền") || name.includes("tâm lý")) {
    return { accent: "#8B5CF6" };
  }
  if (name.includes("giấc ngủ") || name.includes("ngủ") || name.includes("sleep")) {
    return { accent: "#3B82F6" };
  }
  if (name.includes("công nghệ") || name.includes("ai") || name.includes("tech")) {
    return { accent: "var(--hp-primary)" };
  }
  return { accent: "var(--hp-primary)" };
};

// Reading time calculator helper
const getReadTime = (title: string, summary?: string) => {
  const text = title + " " + (summary || "");
  const words = text.trim().split(/\s+/).length;
  const time = Math.max(3, Math.ceil(words / 150));
  return `${time} phút đọc`;
};

// Date formatter helper
const formatDate = (dateStr: string) => {
  try {
    const date = new Date(dateStr);
    return `${date.getDate()} Tháng ${date.getMonth() + 1}, ${date.getFullYear()}`;
  } catch (e) {
    return dateStr;
  }
};

export default function Blog() {
  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [activeCategoryId, setActiveCategoryId] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [blogs, setBlogs] = useState<BlogType[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load categories on component mount
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await blogApi.getCategories();
        setCategories(data || []);
      } catch (err) {
        console.error("Lỗi khi tải danh mục:", err);
      }
    };
    loadCategories();
  }, []);

  // Debounce search term to minimize API requests
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 400);

    return () => clearTimeout(handler);
  }, [searchTerm]);

  // Load blogs whenever category or debounced search term changes
  useEffect(() => {
    const loadBlogs = async () => {
      setIsLoading(true);
      try {
        const catId = activeCategoryId === "all" ? undefined : activeCategoryId;
        const res = await blogApi.getBlogs(catId, debouncedSearch);
        setBlogs(res.items || []);
      } catch (err) {
        console.error("Lỗi khi tải bài viết:", err);
      } finally {
        setIsLoading(false);
      }
    };
    loadBlogs();
  }, [activeCategoryId, debouncedSearch]);

  // Combined category list: virtual "Tất cả" + loaded categories
  const categoriesList = [{ id: "all", name: "Tất cả" }, ...categories];

  // We treat the first item in the dynamic list as the featured post
  // only when we are viewing "All" categories and no search term is typed.
  const isDefaultView = activeCategoryId === "all" && !debouncedSearch;
  const featured = isDefaultView && blogs.length > 0 ? blogs[0] : null;

  // The remaining posts or the full list if there is no featured post
  const regular = featured ? blogs.slice(1) : blogs;

  const featuredMeta = featured ? getCategoryMeta(featured.categoryName) : null;

  return (
    <main style={{ background: "var(--hp-bg-page)" }}>
      <style dangerouslySetInnerHTML={{ __html: `
        /* Responsive CSS for Blog Page */
        @media (max-width: 767px) {
          .blog-hero {
            padding: 100px 1.5rem 40px !important;
          }
          .category-filter-section {
            padding: 12px 1.5rem !important;
            top: 72px !important;
          }
          .featured-post-section {
            padding: 24px 1.5rem 0 !important;
          }
          .featured-grid {
            grid-template-columns: 1fr !important;
            border-radius: var(--hp-radius-lg) !important;
          }
          .featured-visual {
            display: none !important;
          }
          .featured-content {
            padding: 24px 16px !important;
          }
          .featured-meta,
          .featured-summary,
          .featured-button {
            display: none !important;
          }
          .featured-title {
            font-size: 1.3rem !important;
            margin-bottom: 0 !important;
            line-height: 1.3 !important;
          }
          
          .posts-section {
            padding: 24px 1.5rem 64px !important;
          }
          .posts-grid {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
          .post-card-visual {
            display: none !important;
          }
          .post-card-body {
            padding: 16px !important;
          }
          .post-card-meta,
          .post-card-summary,
          .post-card-footer {
            display: none !important;
          }
          .post-card-title {
            font-size: 15px !important;
            margin-bottom: 0 !important;
            line-height: 1.35 !important;
          }
          .post-card {
            height: auto !important;
          }
        }
      `}} />

      {/* Hero */}
      <section className="blog-hero" style={{ background: "var(--hp-gradient-hero)", padding: "152px 2rem 70px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
          <div style={{ position: "absolute", top: "-80px", right: "-80px", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(54,208,126,0.12) 0%, transparent 70%)", borderRadius: "50%" }} />
        </div>
        <div style={{ position: "relative", maxWidth: "700px", margin: "0 auto" }}>
          <span style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(54,208,126,0.15)", border: "1px solid rgba(54,208,126,0.3)",
            borderRadius: "var(--hp-radius-pill)", padding: "6px 18px",
            color: "var(--hp-primary)", fontSize: "13px", fontWeight: 700,
            marginBottom: "24px",
          }}>
            ✍️ TIN TỨC & KIẾN THỨC
          </span>
          <h1 style={{
            fontFamily: "var(--font-archivo)",
            fontSize: "clamp(2rem, 4.5vw, 3.4rem)", fontWeight: 800, lineHeight: 1.18,
            color: "#fff", marginBottom: "18px",
          }}>
            Blog sức khỏe từ{" "}
            <span style={{ background: "var(--hp-gradient)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", fontStyle: "italic" }}>
              chuyên gia
            </span>
          </h1>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "17px", lineHeight: 1.7, marginBottom: "40px" }}>
            Khám phá hàng trăm bài viết khoa học về dinh dưỡng, luyện tập, sức khỏe tinh thần và công nghệ AI sức khỏe.
          </p>
          {/* Search */}
          <div style={{ position: "relative", maxWidth: "480px", margin: "0 auto" }}>
            <span style={{ position: "absolute", left: "18px", top: "50%", transform: "translateY(-50%)", fontSize: "18px" }}>🔍</span>
            <input
              type="text"
              placeholder="Tìm kiếm bài viết..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: "100%", padding: "14px 18px 14px 50px",
                borderRadius: "var(--hp-radius-pill)", border: "none", outline: "none",
                fontSize: "15px", fontWeight: 500, background: "rgba(255,255,255,0.1)",
                color: "#fff", backdropFilter: "blur(10px)",
                boxSizing: "border-box",
              }}
              onFocus={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.18)"}
              onBlur={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.1)"}
            />
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="category-filter-section scroll-ignore" style={{ background: "#fff", borderBottom: "1px solid var(--hp-bg-card)", padding: "20px 2rem", position: "sticky", top: "72px", zIndex: 50 }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", gap: "10px", overflowX: "auto", flexWrap: "wrap" }}>
          {categoriesList.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategoryId(cat.id)}
              style={{
                padding: "8px 20px", borderRadius: "var(--hp-radius-pill)", border: "1.5px solid",
                borderColor: activeCategoryId === cat.id ? "var(--hp-primary)" : "rgba(0,0,0,0.12)",
                background: activeCategoryId === cat.id ? "var(--hp-primary)" : "transparent",
                color: activeCategoryId === cat.id ? "#fff" : "var(--hp-text-muted)",
                fontSize: "13px", fontWeight: 600, cursor: "pointer",
                transition: "all 0.2s", whiteSpace: "nowrap" as const,
              }}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Post */}
      {featured && featuredMeta && (
        <section className="featured-post-section" style={{ padding: "64px 2rem 0", background: "var(--hp-bg-light)" }}>
          <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
            <p style={{ color: "var(--hp-primary)", fontWeight: 700, fontSize: "13px", letterSpacing: "0.5px", marginBottom: "20px" }}>
              BÀI VIẾT MỚI NHẤT
            </p>
            <div style={{
              display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0",
              borderRadius: "var(--hp-radius-xl)", overflow: "hidden",
              background: "#fff",
            }}
              className="featured-grid"
            >
              {/* Visual (Thumbnail or fallback Emoji) */}
              {featured.thumbnailUrl ? (
                <div className="featured-visual" style={{ position: "relative", minHeight: "320px" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={featured.thumbnailUrl}
                    alt={featured.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", inset: 0 }}
                  />
                </div>
              ) : (
                <div className="featured-visual" style={{
                  background: "linear-gradient(135deg, #0D1F15, #1A4530)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "120px", padding: "60px",
                }}>
                </div>
              )}
              {/* Content */}
              <div className="featured-content" style={{ padding: "48px 40px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <div className="featured-meta" style={{ display: "flex", gap: "10px", marginBottom: "18px", flexWrap: "wrap" as const }}>
                  <span style={{ background: `${featuredMeta.accent}18`, color: featuredMeta.accent, border: `1px solid ${featuredMeta.accent}35`, borderRadius: "var(--hp-radius-pill)", padding: "4px 12px", fontSize: "12px", fontWeight: 700 }}>{featured.categoryName}</span>
                  <span style={{ color: "var(--hp-text-muted)", fontSize: "13px", padding: "4px 0" }}>{formatDate(featured.createdAt)} · {getReadTime(featured.title, featured.summary)}</span>
                </div>
                <h2 className="featured-title" style={{ fontFamily: "var(--font-archivo)", fontSize: "clamp(1.4rem, 2.5vw, 2rem)", fontWeight: 800, color: "var(--hp-text-dark)", lineHeight: 1.28, marginBottom: "16px" }}>{featured.title}</h2>
                <p className="featured-summary" style={{ color: "var(--hp-text-muted)", fontSize: "15px", lineHeight: 1.75, marginBottom: "28px" }}>{featured.summary || "Xem chi tiết bài viết này để cập nhật thêm các kiến thức sức khỏe bổ ích từ HealthPath."}</p>
                <Link
                  className="featured-button"
                  href={`/blog/${featured.slug}`}
                  style={{
                    display: "inline-flex", alignItems: "center", gap: "8px",
                    background: "var(--hp-gradient)", border: "none", borderRadius: "var(--hp-radius-pill)",
                    padding: "12px 28px", fontSize: "14px", fontWeight: 700, color: "#0A0A0A",
                    cursor: "pointer", width: "fit-content", transition: "transform 0.2s",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-2px)"}
                  onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
                >
                  Đọc bài viết →
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Posts Grid */}
      <section className="posts-section" style={{ padding: "60px 2rem 96px", background: "var(--hp-bg-light)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          {isLoading ? (
            <div style={{ textAlign: "center", padding: "80px 0", color: "var(--hp-text-muted)" }}>
              <div className="hp-float" style={{ fontSize: "48px", marginBottom: "16px" }}>🟢</div>
              <p style={{ fontSize: "17px", fontWeight: 500 }}>Đang tải bài viết từ hệ thống...</p>
            </div>
          ) : blogs.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 0", color: "var(--hp-text-muted)" }}>
              <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔍</div>
              <p style={{ fontSize: "17px" }}>Không tìm thấy bài viết phù hợp.</p>
            </div>
          ) : (
            <>
              {regular.length > 0 && (
                <div className="posts-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(310px, 1fr))", gap: "28px" }}>
                  {regular.map((post) => {
                    const meta = getCategoryMeta(post.categoryName);
                    return (
                      <Link href={`/blog/${post.slug}`} key={post.id} style={{ textDecoration: "none" }}>
                        <article
                          className="post-card"
                          style={{
                            background: "#fff", borderRadius: "var(--hp-radius-lg)",
                            overflow: "hidden", boxShadow: "var(--hp-shadow-sm)",
                            transition: "box-shadow 0.25s, transform 0.25s",
                            cursor: "pointer", height: "100%", display: "flex", flexDirection: "column",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.boxShadow = "var(--hp-shadow-md)";
                            e.currentTarget.style.transform = "translateY(-5px)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.boxShadow = "var(--hp-shadow-sm)";
                            e.currentTarget.style.transform = "translateY(0)";
                          }}
                        >
                          {/* Card visual */}
                          {post.thumbnailUrl ? (
                            <div className="post-card-visual" style={{ height: "160px", overflow: "hidden", position: "relative" }}>
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={post.thumbnailUrl}
                                alt={post.title}
                                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                              />
                            </div>
                          ) : (
                            <div className="post-card-visual" style={{
                              height: "160px", background: `linear-gradient(135deg, ${meta.accent}20, ${meta.accent}08)`,
                              display: "flex", alignItems: "center", justifyContent: "center",
                              fontSize: "64px", borderBottom: `2px solid ${meta.accent}15`,
                            }}>
                            </div>
                          )}
                          <div className="post-card-body" style={{ padding: "24px", display: "flex", flexDirection: "column", flex: 1 }}>
                            <div className="post-card-meta" style={{ display: "flex", gap: "10px", marginBottom: "14px", alignItems: "center" }}>
                              <span style={{ background: `${meta.accent}18`, color: meta.accent, border: `1px solid ${meta.accent}35`, borderRadius: "var(--hp-radius-pill)", padding: "3px 10px", fontSize: "11px", fontWeight: 700 }}>{post.categoryName}</span>
                              <span style={{ color: "var(--hp-text-muted)", fontSize: "12px" }}>{getReadTime(post.title, post.summary)}</span>
                            </div>
                            <h3 className="post-card-title" style={{ fontFamily: "var(--font-archivo)", fontSize: "16px", fontWeight: 700, color: "var(--hp-text-dark)", lineHeight: 1.4, marginBottom: "10px" }}>{post.title}</h3>
                            <p className="post-card-summary" style={{ color: "var(--hp-text-muted)", fontSize: "14px", lineHeight: 1.65, marginBottom: "18px", flex: 1 }}>
                              {post.summary || "Xem chi tiết bài viết này để cập nhật thêm các kiến thức sức khỏe bổ ích từ HealthPath."}
                            </p>
                            <div className="post-card-footer" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "auto" }}>
                              <span style={{ color: "var(--hp-text-muted)", fontSize: "12px" }}>{formatDate(post.createdAt)}</span>
                              <span style={{ color: meta.accent, fontSize: "13px", fontWeight: 700 }}>Đọc tiếp →</span>
                            </div>
                          </div>
                        </article>
                      </Link>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section style={{ background: "var(--hp-bg-dark)", padding: "80px 2rem", textAlign: "center" }}>
        <div style={{ maxWidth: "560px", margin: "0 auto" }}>
          <div style={{ fontSize: "40px", marginBottom: "20px" }}>📬</div>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 800, color: "#fff", marginBottom: "14px" }}>
            Nhận bài viết mới mỗi tuần
          </h2>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "15px", marginBottom: "32px" }}>
            Cùng hơn 20,000 người đăng ký nhận kiến thức sức khỏe chất lượng từ HealthPath.
          </p>
          <div style={{ display: "flex", gap: "10px", maxWidth: "420px", margin: "0 auto" }}>
            <input
              type="email"
              placeholder="Email của bạn..."
              style={{
                flex: 1, padding: "14px 18px", borderRadius: "var(--hp-radius-pill)",
                border: "1.5px solid rgba(255,255,255,0.15)", background: "rgba(255,255,255,0.07)",
                color: "#fff", fontSize: "14px", outline: "none",
              }}
            />
            <button style={{
              background: "var(--hp-gradient)", border: "none", borderRadius: "var(--hp-radius-pill)",
              padding: "14px 24px", fontWeight: 700, fontSize: "14px", color: "#0A0A0A",
              cursor: "pointer", whiteSpace: "nowrap" as const,
            }}>
              Đăng ký
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}