import Hero from "@/section/homepage/Hero";
import MarqueeBanner from "@/section/homepage/MarqueeBanner";
import Features from "@/section/homepage/Features";
import Partners from "@/section/homepage/Partners";
import Testimonials from "@/section/homepage/Testimonials";
import BlogSection from "@/section/homepage/BlogSection";
import DownloadDir from "@/section/homepage/DownloadDir";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: "HealthPath",
  applicationCategory: "HealthApplication",
  operatingSystem: "Android",
  description:
    "Ứng dụng chăm sóc sức khỏe tâm lý với bài tập hít thở, giãn cơ, nhạc thư giãn, âm thanh trị liệu và người bạn đồng hành ảo.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "VND",
  },
  featureList: [
    "Bài tập giãn cơ và hít thở sâu",
    "Nhạc thư giãn và âm thanh tần số thấp (binaural beats)",
    "Người bạn đồng hành ảo tương tác",
    "Thiền hướng dẫn giảm căng thẳng",
  ],
  inLanguage: "vi",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main>
        <Hero />
        <MarqueeBanner />
        <Features />
        {/* <Partners />
        <Testimonials /> */}
        <BlogSection />
        <DownloadDir />
      </main>
    </>
  );
}
