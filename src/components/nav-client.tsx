"use client";
import { useEffect, useState } from "react";

export function NavClient() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(251,250,247,0.97)" : "rgba(251,250,247,0.88)",
        backdropFilter: "blur(16px)",
        borderBottom: scrolled ? "1px solid rgba(11,61,46,0.12)" : "1px solid transparent",
        boxShadow: scrolled ? "0 4px 24px rgba(11,61,46,0.06)" : "none",
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-cormorant)",
          fontSize: "1.15rem",
          color: "#0B3D2E",
          letterSpacing: "0.04em",
          fontWeight: 400,
        }}
      >
        Katharina Plodek
      </span>
      <a href="#kontakt" className="nav-cta text-sm font-medium px-5 py-2 rounded-full transition-all">
        Kontakt
      </a>
    </nav>
  );
}
