import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display, Archivo } from "next/font/google";
import "./globals.css";
import Navbar from "@/section/Navbar";
import Footer from "@/section/Footer";
import ScrollWrapper from "@/components/ScrollWrapper";

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin", "vietnamese"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin", "vietnamese"],
  variable: "--font-archivo",
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "HealthPath – Ứng dụng chăm sóc sức khỏe tâm lý & thư giãn",
  description:
    "HealthPath giúp bạn cải thiện sức khỏe tâm lý với bài tập hít thở, giãn cơ, nhạc thư giãn, âm thanh trị liệu và người bạn đồng hành ảo. Tải miễn phí trên Google Play.",
  keywords: [
    "sức khỏe tâm lý",
    "thư giãn",
    "thiền định",
    "hít thở sâu",
    "giãn cơ",
    "nhạc thư giãn",
    "binaural beats",
    "giảm căng thẳng",
    "chăm sóc tinh thần",
    "ứng dụng sức khỏe",
    "HealthPath",
    "mental health app",
    "relaxation",
  ],
  openGraph: {
    title: "HealthPath – Chăm sóc sức khỏe tâm lý toàn diện",
    description:
      "Bài tập thư giãn, nhạc trị liệu và bạn đồng hành ảo — tất cả trong một ứng dụng. Bắt đầu hành trình chữa lành ngay hôm nay.",
    type: "website",
    locale: "vi_VN",
    siteName: "HealthPath",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://healthpath.vn",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="vi"
      className={`${jakartaSans.variable} ${playfair.variable} ${archivo.variable} w-full h-full antialiased overflow-x-hidden max-w-full`}
    >
      <body className="min-h-full w-full flex flex-col bg-white overflow-x-hidden">
        <Navbar />
        <ScrollWrapper>
          {children}
        </ScrollWrapper>
        <Footer />
      </body>
    </html>
  );
}
