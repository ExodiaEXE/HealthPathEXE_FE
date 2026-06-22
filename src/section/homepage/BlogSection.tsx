"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import blogApi from "@/lib/api/blogApi";
import { Blog as BlogType } from "@/schema/blog";

// Fallback high-quality images based on category name
const getCategoryFallbackImage = (categoryName: string) => {
  const name = categoryName.toLowerCase();
  if (name.includes("dinh dưỡng") || name.includes("ăn uống") || name.includes("nutrition")) {
    return "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80"; // Salad
  }
  if (name.includes("luyện tập") || name.includes("thể thao") || name.includes("luyện") || name.includes("fitness")) {
    return "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80"; // Running / Gym
  }
  if (name.includes("tinh thần") || name.includes("stress") || name.includes("thiền") || name.includes("tâm lý")) {
    return "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80"; // Yoga / Meditation
  }
  if (name.includes("giấc ngủ") || name.includes("ngủ") || name.includes("sleep")) {
    return "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=600&q=80"; // Bedroom / Sleep
  }
  return "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=600&q=80"; // General health
};

// Fallback card badge colors based on category
const getCategoryColor = (categoryName: string) => {
  const name = categoryName.toLowerCase();
  if (name.includes("dinh dưỡng") || name.includes("ăn uống") || name.includes("nutrition")) {
    return "var(--hp-primary)";
  }
  if (name.includes("luyện tập") || name.includes("thể thao") || name.includes("luyện") || name.includes("fitness")) {
    return "var(--hp-accent)";
  }
  if (name.includes("tinh thần") || name.includes("stress") || name.includes("thiền") || name.includes("tâm lý")) {
    return "#8B5CF6";
  }
  if (name.includes("giấc ngủ") || name.includes("ngủ") || name.includes("sleep")) {
    return "#3B82F6";
  }
  return "var(--hp-primary)";
};

// Formatting helpers
const formatDate = (dateStr: string) => {
  try {
    const date = new Date(dateStr);
    return `${date.getDate()} Tháng ${date.getMonth() + 1}, ${date.getFullYear()}`;
  } catch (e) {
    return dateStr;
  }
};

const getReadTime = (title: string, summary?: string) => {
  const text = title + " " + (summary || "");
  const words = text.trim().split(/\s+/).length;
  const time = Math.max(3, Math.ceil(words / 150));
  return `${time} phút đọc`;
};

export default function BlogSection() {
  const [blogs, setBlogs] = useState<BlogType[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadLatestBlogs = async () => {
      try {
        const res = await blogApi.getBlogs(undefined, undefined, 1, 3);
        setBlogs(res.items || []);
      } catch (err) {
        console.error("Lỗi khi tải bài viết trang chủ:", err);
      } finally {
        setIsLoading(false);
      }
    };
    loadLatestBlogs();
  }, []);

  return (
    <section style={{ background: "var(--hp-bg-page)", padding: "100px 2rem" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "52px", flexWrap: "wrap", gap: "20px" }}>
          <div>
            <span style={{
              display: "inline-block", marginBottom: "14px",
              background: "rgba(54,208,126,0.12)", color: "var(--hp-primary)",
              border: "1px solid rgba(54,208,126,0.25)", borderRadius: "var(--hp-radius-pill)",
              padding: "5px 16px", fontSize: "12px", fontWeight: 700, letterSpacing: "0.8px",
              textTransform: "uppercase" as const,
            }}>Kiến thức sức khỏe</span>
            <h2 style={{
              fontFamily: "var(--font-heading)", fontSize: "clamp(1.8rem,3vw,2.6rem)",
              fontWeight: 800, color: "var(--hp-text-dark)", lineHeight: 1.2,
            }}>
              Bài viết mới nhất
            </h2>
          </div>
          <Link href="/blog" style={{ textDecoration: "none" }}>
            <button style={{
              background: "none", border: "1.5px solid var(--hp-primary)",
              borderRadius: "var(--hp-radius-pill)", padding: "10px 24px",
              color: "var(--hp-primary)", fontWeight: 700, fontSize: "14px", cursor: "pointer",
              transition: "background 0.2s, color 0.2s"
            }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "var(--hp-primary)"; e.currentTarget.style.color = "#fff"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = "var(--hp-primary)"; }}
            >
              Xem tất cả →
            </button>
          </Link>
        </div>

        {/* Cards / Grid */}
        {isLoading ? (
          <div style={{ textAlign: "center", padding: "40px 0", color: "var(--hp-text-muted)" }}>
            <div className="hp-float" style={{ fontSize: "36px", marginBottom: "12px" }}>💚</div>
            <p style={{ fontSize: "15px", fontWeight: 500 }}>Đang tải bài viết mới nhất...</p>
          </div>
        ) : blogs.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px 0", color: "var(--hp-text-muted)" }}>
            <p style={{ fontSize: "16px" }}>Chưa có bài viết mới.</p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px,1fr))", gap: "24px" }}>
            {blogs.map((post) => {
              const categoryColor = getCategoryColor(post.categoryName);
              const imgUrl = post.thumbnailUrl || getCategoryFallbackImage(post.categoryName);
              
              return (
                <Link href={`/blog/${post.slug}`} key={post.id} style={{ textDecoration: "none" }}>
                  <article style={{
                    background: "var(--hp-bg-page)", borderRadius: "var(--hp-radius-lg)",
                    border: "1px solid rgba(0,0,0,0.07)", overflow: "hidden",
                    boxShadow: "var(--hp-shadow-sm)", transition: "transform 0.25s, box-shadow 0.25s",
                    cursor: "pointer", height: "100%", display: "flex", flexDirection: "column"
                  }}
                    onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "var(--hp-shadow-md)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "var(--hp-shadow-sm)"; }}
                  >
                    {/* Image */}
                    <div style={{ height: "210px", overflow: "hidden", position: "relative" }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={imgUrl} alt={post.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      <span style={{
                        position: "absolute", top: "14px", left: "14px",
                        background: categoryColor, color: "#fff",
                        borderRadius: "var(--hp-radius-pill)", padding: "4px 12px",
                        fontSize: "11px", fontWeight: 700,
                      }}>{post.categoryName}</span>
                    </div>

                    {/* Body */}
                    <div style={{ padding: "22px", display: "flex", flexDirection: "column", flex: 1 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                        <span style={{ color: "var(--hp-text-muted)", fontSize: "12px" }}>{formatDate(post.createdAt)}</span>
                        <span style={{ color: "var(--hp-text-muted)", fontSize: "12px" }}>{getReadTime(post.title, post.summary)}</span>
                      </div>
                      <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "17px", fontWeight: 700, color: "var(--hp-text-dark)", lineHeight: 1.35, marginBottom: "10px" }}>
                        {post.title}
                      </h3>
                      <p style={{ color: "var(--hp-text-muted)", fontSize: "14px", lineHeight: 1.65, margin: 0, flex: 1 }}>
                        {post.summary || "Xem chi tiết để đọc bài viết này từ HealthPath."}
                      </p>
                    </div>
                  </article>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
