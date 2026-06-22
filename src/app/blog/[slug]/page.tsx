import Link from "next/link";
import blogApi from "@/lib/api/blogApi";
import { Metadata } from "next";

interface Params {
  slug: string;
}

// Generate SEO Metadata for specific blog post
export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const post = await blogApi.getBlogBySlug(slug);
    return {
      title: `${post.title} | HealthPath Blog`,
      description: post.summary || "Khám phá kiến thức sức khỏe bổ ích từ HealthPath.",
      openGraph: {
        title: post.title,
        description: post.summary || "Đọc bài viết trên HealthPath Blog.",
        images: post.thumbnailUrl ? [{ url: post.thumbnailUrl }] : [],
      },
    };
  } catch (e) {
    return {
      title: "Bài viết | HealthPath",
    };
  }
}

// Category fallback emojis and accent colors
const getCategoryMeta = (categoryName: string) => {
  const name = categoryName.toLowerCase();
  if (name.includes("dinh dưỡng") || name.includes("ăn uống") || name.includes("nutrition")) {
    return { emoji: "🥗", accent: "var(--hp-primary)" };
  }
  if (name.includes("luyện tập") || name.includes("thể thao") || name.includes("luyện") || name.includes("fitness")) {
    return { emoji: "🏃", accent: "var(--hp-accent)" };
  }
  if (name.includes("tinh thần") || name.includes("stress") || name.includes("thiền") || name.includes("tâm lý")) {
    return { emoji: "🧘", accent: "#8B5CF6" };
  }
  if (name.includes("giấc ngủ") || name.includes("ngủ") || name.includes("sleep")) {
    return { emoji: "😴", accent: "#3B82F6" };
  }
  if (name.includes("công nghệ") || name.includes("ai") || name.includes("tech")) {
    return { emoji: "🤖", accent: "var(--hp-primary)" };
  }
  return { emoji: "📝", accent: "var(--hp-primary)" };
};

// Reading time calculator helper
const getReadTime = (title: string, body: string) => {
  const text = title + " " + body;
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

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  let post;
  
  try {
    post = await blogApi.getBlogBySlug(slug);
  } catch (err) {
    console.error("Lỗi khi tải bài viết chi tiết:", err);
  }

  // Handle case when article is not found or endpoint fails
  if (!post) {
    return (
      <main style={{ background: "var(--hp-bg-page)", minHeight: "100vh", padding: "160px 2rem 100px", textAlign: "center" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <div style={{ fontSize: "64px", marginBottom: "20px" }}>⚠️</div>
          <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "2rem", fontWeight: 800, color: "var(--hp-text-dark)", marginBottom: "16px" }}>
            Không tìm thấy bài viết
          </h1>
          <p style={{ color: "var(--hp-text-muted)", fontSize: "16px", marginBottom: "32px" }}>
            Bài viết bạn đang tìm kiếm không tồn tại hoặc đã bị gỡ bỏ khỏi hệ thống.
          </p>
          <Link
            href="/blog"
            style={{
              display: "inline-block", background: "var(--hp-gradient)",
              border: "none", borderRadius: "var(--hp-radius-pill)",
              padding: "12px 32px", fontSize: "15px", fontWeight: 700,
              color: "#0A0A0A", textDecoration: "none",
            }}
          >
            Quay lại Blog
          </Link>
        </div>
      </main>
    );
  }

  const meta = getCategoryMeta(post.categoryName);

  return (
    <main style={{ background: "var(--hp-bg-page)", minHeight: "100vh", padding: "152px 0 96px" }}>
      <style dangerouslySetInnerHTML={{ __html: `
        .blog-content-body p {
          margin-bottom: 24px;
        }
        .blog-content-body h2 {
          font-family: var(--font-heading);
          font-size: 1.8rem;
          font-weight: 800;
          color: var(--hp-text-dark);
          margin-top: 40px;
          margin-bottom: 16px;
        }
        .blog-content-body h3 {
          font-family: var(--font-heading);
          font-size: 1.4rem;
          font-weight: 700;
          color: var(--hp-text-dark);
          margin-top: 32px;
          margin-bottom: 12px;
        }
        .blog-content-body ul, .blog-content-body ol {
          margin-bottom: 24px;
          padding-left: 24px;
        }
        .blog-content-body li {
          margin-bottom: 8px;
        }
        .blog-content-body blockquote {
          border-left: 4px solid var(--hp-primary);
          padding-left: 20px;
          margin-left: 0;
          margin-bottom: 24px;
          font-style: italic;
          color: var(--hp-text-muted);
        }
        .blog-content-body img {
          max-width: 100%;
          height: auto;
          border-radius: var(--hp-radius-md);
          margin: 32px 0;
        }
        .blog-content-body strong {
          color: var(--hp-text-dark);
          font-weight: 700;
        }
      `}} />

      <article style={{ maxWidth: "800px", margin: "0 auto", padding: "0 2rem" }}>
        <div style={{ marginBottom: "32px" }}>
          <Link
            href="/blog"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              color: "var(--hp-primary)",
              fontWeight: 700,
              fontSize: "14px",
              textDecoration: "none",
              marginBottom: "28px",
            }}
            id="back-to-blog-link"
          >
            ← Quay lại Blog
          </Link>
          
          <div style={{ display: "flex", gap: "12px", marginBottom: "16px", flexWrap: "wrap" }}>
            <span style={{
              background: `${meta.accent}18`, color: meta.accent,
              border: `1px solid ${meta.accent}35`, borderRadius: "var(--hp-radius-pill)",
              padding: "4px 14px", fontSize: "12px", fontWeight: 700
            }}>
              {post.categoryName}
            </span>
            <span style={{ color: "var(--hp-text-muted)", fontSize: "13px", padding: "4px 0" }}>
              Lượt xem: {post.views}
            </span>
          </div>

          <h1 style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800,
            lineHeight: 1.2, color: "var(--hp-text-dark)", marginBottom: "20px"
          }}>
            {post.title}
          </h1>

          <div style={{ display: "flex", alignItems: "center", gap: "12px", color: "var(--hp-text-muted)", fontSize: "14px" }}>
            <span>📅 {formatDate(post.createdAt)}</span>
            <span>·</span>
            <span>⏱️ {getReadTime(post.title, post.body)}</span>
          </div>
        </div>

        {/* Visual Hero Header */}
        <div style={{
          borderRadius: "var(--hp-radius-xl)", overflow: "hidden",
          boxShadow: "var(--hp-shadow-md)", marginBottom: "48px"
        }}>
          {post.thumbnailUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.thumbnailUrl}
              alt={post.title}
              style={{ width: "100%", height: "auto", maxHeight: "480px", objectFit: "cover" }}
            />
          ) : (
            <div style={{
              background: "linear-gradient(135deg, #0D1F15, #1A4530)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "160px", padding: "80px 0"
            }}>
              {meta.emoji}
            </div>
          )}
        </div>

        {/* Summary text */}
        {post.summary && (
          <div style={{
            background: "var(--hp-bg-light)", borderLeft: "4px solid var(--hp-primary)",
            borderRadius: "0 var(--hp-radius-md) var(--hp-radius-md) 0",
            padding: "24px", marginBottom: "40px", fontStyle: "italic",
            color: "var(--hp-text-body)", fontSize: "16px", lineHeight: 1.7
          }}>
            {post.summary}
          </div>
        )}

        {/* Main Content Body */}
        <div
          style={{
            color: "var(--hp-text-body)", fontSize: "17px", lineHeight: 1.85,
          }}
          className="blog-content-body"
          dangerouslySetInnerHTML={{ __html: post.body }}
        />
      </article>
    </main>
  );
}
