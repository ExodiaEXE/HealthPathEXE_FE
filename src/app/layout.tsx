import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/section/Navbar";
import Footer from "@/section/Footer";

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

export const metadata: Metadata = {
  title: "HealthPath – Hành trình sức khỏe cá nhân hóa",
  description:
    "HealthPath giúp bạn xây dựng kế hoạch sức khỏe cá nhân hóa với AI, theo dõi dinh dưỡng và đạt mục tiêu của mình.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="vi"
      className={`${jakartaSans.variable} ${playfair.variable} w-full h-full antialiased overflow-x-hidden max-w-full`}
    >
      <body className="min-h-full w-full flex flex-col bg-white overflow-x-hidden">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
