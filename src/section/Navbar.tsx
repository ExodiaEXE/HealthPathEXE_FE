"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { GooglePlayIcon } from "@/components/icons";
import Image from "next/image";
import { APP_URL } from "@/lib/appUrl";

const LINKS = [
  { label: "Trang chủ", href: "/" },
  { label: "Giới thiệu", href: "/about" },
  { label: "Tin tức", href: "/blog" },
  { label: "Kiến thức sức khỏe", href: "/knowledge" },
  { label: "Hỗ trợ", href: "/support" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          width: "100%",
          zIndex: 100,
          transition: "background 0.35s ease, box-shadow 0.35s ease",
          background: scrolled ? "rgba(10,10,10,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(14px)" : "none",
          boxShadow: scrolled ? "0 1px 0 rgba(255,255,255,0.07)" : "none",
        }}
      >
        <div
          className="hp-navbar-inner"
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 2rem",
            height: "72px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}>
            <Image
              src="/image.png"
              alt="HealthPath Logo"
              width={38}
              height={38}
              style={{ borderRadius: "11px" }}
            />
            <span
              className="hp-logo-text"
              style={{
                fontFamily: "var(--font-heading)",
                fontWeight: 700,
                fontSize: "20px",
                color: "var(--hp-text-white)",
                letterSpacing: "-0.3px",
              }}
            >
              HealthPath
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hp-nav-desktop" style={{ gap: "2rem", alignItems: "center" }}>
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                style={{
                  textDecoration: "none",
                  color: "rgba(255,255,255,0.80)",
                  fontSize: "14px",
                  fontWeight: 500,
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--hp-primary)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.80)")}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <button
              className="hp-download-btn"
              style={{
                background: "var(--hp-gradient)",
                border: "none",
                borderRadius: "var(--hp-radius-pill)",
                padding: "10px 22px",
                color: "var(--hp-text-dark)",
                fontWeight: 700,
                fontSize: "14px",
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              <Link href={APP_URL} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "8px", color: "inherit", textDecoration: "none" }}>
                <GooglePlayIcon size={24} />
                <span className="hp-download-text">Tải ứng dụng</span>
              </Link>
            </button>

            {/* Hamburger */}
            <button
              className="hp-hamburger"
              onClick={() => setMobileOpen((v) => !v)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                flexDirection: "column",
                gap: "5px",
                padding: "4px",
              }}
              aria-label="Toggle menu"
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  style={{
                    display: "block",
                    width: "22px",
                    height: "2px",
                    background: "var(--hp-text-white)",
                    borderRadius: "2px",
                    transition: "opacity 0.2s",
                    opacity: mobileOpen && i === 1 ? 0 : 1,
                  }}
                />
              ))}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div
            style={{
              background: "rgba(10,10,10,0.97)",
              padding: "1rem 2rem 1.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
            }}
          >
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                style={{
                  color: "rgba(255,255,255,0.85)",
                  textDecoration: "none",
                  fontSize: "15px",
                  fontWeight: 500,
                }}
              >
                {l.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      <style>{`
        .hp-nav-desktop {
          display: none;
        }
        .hp-hamburger {
          display: flex;
        }
        @media (min-width: 768px) {
          .hp-nav-desktop {
            display: flex;
          }
          .hp-hamburger {
            display: none;
          }
        }
        @media (max-width: 767px) {
          .hp-logo-text {
            display: none !important;
          }
          .hp-download-text {
            display: none !important;
          }
          .hp-download-btn {
            padding: 8px 10px !important;
          }
        }
        @media (max-width: 480px) {
          .hp-navbar-inner {
            padding: 0 1rem !important;
          }
        }
      `}</style>
    </>
  );
}
