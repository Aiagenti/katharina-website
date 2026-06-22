import Image from "next/image";
import { Mail, CheckCircle2 } from "lucide-react";
import { NavClient } from "@/components/nav-client";
import { HeroSection } from "@/components/hero-section";
import { ServicesSection } from "@/components/services-section";
import { ProcessSection } from "@/components/process-section";
import { ContactForm } from "@/components/contact-form";
import { ScrollReveal } from "@/components/scroll-reveal";

const BENEFITS = [
  "Keine technischen Vorkenntnisse nötig",
  "Speziell für Ehrenamt & kleine Teams",
  "Persönliche Begleitung von Anfang an",
];

export default function Home() {
  return (
    <main className="flex flex-col">
      <NavClient />
      <HeroSection />

      {/* ── BENEFITS STRIP ─────────────────────────────── */}
      <div
        className="py-5 px-6 md:px-12"
        style={{ background: "#0B3D2E", borderBottom: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12">
          {BENEFITS.map((b) => (
            <div key={b} className="benefit-item" style={{ color: "rgba(247,242,234,0.8)" }}>
              <CheckCircle2 size={15} style={{ color: "#3FBF9A", flexShrink: 0 }} />
              <span className="text-sm font-light">{b}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── ÜBER MICH ──────────────────────────────────── */}
      <section id="ueber-mich" className="py-28 px-6 md:px-12" style={{ background: "#FBFAF7" }}>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <ScrollReveal direction="left">
            <p className="text-xs font-medium tracking-widest uppercase mb-5" style={{ color: "#2D7A58" }}>
              Über mich
            </p>
            <h2 className="mb-7" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#0B3D2E" }}>
              Technik, die zuhört.
            </h2>
            <p className="mb-5" style={{ color: "#3d3630", lineHeight: 1.8 }}>
              Ich bin Katharina Plodek — Ingenieurin für Elektro- und Informationstechnik
              und zertifizierte AI Agent Builderin. Ich übersetze zwischen zwei Welten:
              der Technik und der Musik.
            </p>
            <p className="mb-8" style={{ color: "#3d3630", lineHeight: 1.8 }}>
              Mein Ansatz: KI soll entlasten, damit wieder mehr Zeit für das bleibt,
              was wirklich zählt — die Musik. Ich baue Lösungen, die zu kleinen Teams
              und Ehrenamt passen.
            </p>
            <div className="flex items-center gap-3">
              <span className="w-10 h-px" style={{ background: "#C9A84C" }} />
              <span
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "1.1rem",
                  fontStyle: "italic",
                  color: "#0B3D2E",
                }}
              >
                B.Eng. Elektro- & Informationstechnik
              </span>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.15}>
            <div className="flex justify-center">
              <div className="relative">
                <div
                  className="absolute -inset-4 rounded-3xl"
                  style={{
                    background: "radial-gradient(circle at 40% 40%, rgba(201,168,76,0.12) 0%, transparent 70%)",
                  }}
                />
                <Image
                  src="/illustration.jpg"
                  alt="Illustration — Die Welt ist Klang"
                  width={440}
                  height={340}
                  className="relative rounded-2xl"
                  style={{
                    border: "1px solid rgba(11,61,46,0.1)",
                    boxShadow: "0 24px 64px rgba(11,61,46,0.1)",
                  }}
                />
                {/* Floating badge */}
                <div
                  className="absolute -bottom-5 -left-5 px-4 py-2.5 rounded-xl text-sm font-medium"
                  style={{
                    background: "#0B3D2E",
                    color: "#C9A84C",
                    fontFamily: "var(--font-cormorant)",
                    fontSize: "1rem",
                    fontStyle: "italic",
                    boxShadow: "0 8px 24px rgba(11,61,46,0.25)",
                    border: "1px solid rgba(201,168,76,0.2)",
                  }}
                >
                  Die Welt ist Klang.
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── LEISTUNGEN ─────────────────────────────────── */}
      <ServicesSection />

      {/* ── WIE ES FUNKTIONIERT ────────────────────────── */}
      <ProcessSection />

      {/* ── KONTAKT ────────────────────────────────────── */}
      <section id="kontakt" className="py-28 px-6 md:px-12" style={{ background: "#0B3D2E" }}>
        <div className="max-w-3xl mx-auto">
          <ScrollReveal>
            <p className="text-xs font-medium tracking-widest uppercase mb-5 text-center" style={{ color: "#3FBF9A" }}>
              Kontakt
            </p>
            <h2
              className="mb-5 text-center"
              style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#F7F2EA" }}
            >
              Lass uns sprechen.
            </h2>
            <p className="mb-12 text-center" style={{ color: "rgba(247,242,234,0.6)", maxWidth: "36rem", margin: "0 auto 3rem" }}>
              Du hast eine Idee, eine Frage oder möchtest einfach schauen, ob KI für
              deinen Verein sinnvoll ist? Schreib mir — ich antworte persönlich.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <ContactForm />
          </ScrollReveal>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────── */}
      <footer
        className="py-8 px-6 text-center text-sm"
        style={{ background: "#071f17", color: "rgba(247,242,234,0.35)" }}
      >
        <p>© {new Date().getFullYear()} Katharina Plodek · KI für Menschen, nicht für Maschinen</p>
        <div className="mt-2 flex justify-center gap-6">
          <a href="/impressum" style={{ color: "rgba(247,242,234,0.35)" }} className="hover:opacity-70 transition-opacity">
            Impressum
          </a>
          <a href="/datenschutz" style={{ color: "rgba(247,242,234,0.35)" }} className="hover:opacity-70 transition-opacity">
            Datenschutz
          </a>
        </div>
      </footer>
    </main>
  );
}
