import Hero from "@/section/homepage/Hero";
import MarqueeBanner from "@/section/homepage/MarqueeBanner";
import Features from "@/section/homepage/Features";
import Partners from "@/section/homepage/Partners";
import Testimonials from "@/section/homepage/Testimonials";
import BlogSection from "@/section/homepage/BlogSection";
import DownloadDir from "@/section/homepage/DownloadDir";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <MarqueeBanner />
        <Features />
        <Partners />
        <Testimonials />
        <BlogSection />
        <DownloadDir />
      </main>

    </>
  );
}
