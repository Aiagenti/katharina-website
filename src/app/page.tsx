import Image from "next/image";
import { Mail, Bot, Database, Zap, Music, ChevronDown } from "lucide-react";

export default function Home() {
  return (
    <main className="flex flex-col">
      {/* ── NAV ──────────────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12"
        style={{ background: "linear-gradient(to bottom, rgba(11,61,46,0.95), rgba(11,61,46,0))" }}>
        <span style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.1rem", color: "#C9A84C", letterSpacing: "0.05em" }}>
          Katharina Plodek
        </span>
        <a
          href="#kontakt"
          className="nav-cta text-sm font-medium px-4 py-2 rounded-full transition-all"
        >
          Kontakt
        </a>
      </nav>

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6"
        style={{ background: "radial-gradient(circle at 50% 30%, #155040 0%, #0B3D2E 65%)" }}>
        {/* Logo Banner */}
        <div className="w-full max-w-2xl mx-auto mb-12">
          <Image
            src="/logo-banner.png"
            alt="Katharina Plodek Banner"
            width={800}
            height={200}
            className="w-full rounded-xl"
            style={{ boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}
            priority
          />
        </div>

        <p className="text-xs font-medium tracking-widest uppercase mb-4"
          style={{ color: "#3FBF9A" }}>
          Zertifizierte AI Agent Builderin
        </p>

        <h1 className="mb-6" style={{ fontSize: "clamp(3rem, 8vw, 6rem)", color: "#F7F2EA" }}>
          Die Welt ist{" "}
          <em style={{ color: "#C9A84C", fontStyle: "italic" }}>Klang.</em>
        </h1>

        <p className="max-w-lg mx-auto mb-10 text-lg" style={{ color: "rgba(247,242,234,0.8)", fontFamily: "var(--font-dm-sans)", fontWeight: 300 }}>
          KI für Chöre & Musikvereine — gemacht für Menschen, nicht für Maschinen.
        </p>

        <a
          href="#kontakt"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-medium text-sm transition-all"
          style={{ background: "#C9A84C", color: "#0B3D2E" }}
        >
          Termin anfragen
          <Mail size={16} />
        </a>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
          style={{ color: "rgba(201,168,76,0.5)" }}>
          <ChevronDown size={24} />
        </div>
      </section>

      {/* ── ÜBER MICH ────────────────────────────────────── */}
      <section id="ueber-mich" className="py-24 px-6 md:px-12"
        style={{ background: "#1A5C43" }}>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs font-medium tracking-widest uppercase mb-4"
              style={{ color: "#3FBF9A" }}>
              Über mich
            </p>
            <h2 className="mb-6" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#F7F2EA" }}>
              Technik, die zuhört.
            </h2>
            <p className="mb-4" style={{ color: "rgba(247,242,234,0.85)" }}>
              Ich bin Katharina Plodek — Ingenieurin für Elektro- und Informationstechnik
              und zertifizierte AI Agent Builderin. Ich übersetze zwischen zwei Welten:
              der Technik und der Musik.
            </p>
            <p className="mb-6" style={{ color: "rgba(247,242,234,0.85)" }}>
              Mein Ansatz: KI soll entlasten, damit wieder mehr Zeit für das bleibt,
              was wirklich zählt — die Musik. Ich baue Lösungen, die zu kleinen Teams
              und Ehrenamt passen.
            </p>
            <div className="flex items-center gap-3">
              <span className="w-8 h-px" style={{ background: "#C9A84C" }} />
              <span className="text-sm" style={{ color: "#E2C47A", fontFamily: "var(--font-cormorant)", fontSize: "1.1rem", fontStyle: "italic" }}>
                B.Eng. Elektro- & Informationstechnik
              </span>
            </div>
          </div>

          {/* Illustration */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 rounded-2xl"
                style={{ background: "radial-gradient(circle, rgba(201,168,76,0.15) 0%, transparent 70%)" }} />
              <Image
                src="/illustration.jpg"
                alt="Illustration — Die Welt ist Klang"
                width={400}
                height={200}
                className="rounded-2xl"
                style={{ opacity: 0.9, border: "1px solid rgba(201,168,76,0.2)" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── LEISTUNGEN ───────────────────────────────────── */}
      <section id="leistungen" className="py-24 px-6 md:px-12"
        style={{ background: "#0B3D2E" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-medium tracking-widest uppercase mb-4"
              style={{ color: "#3FBF9A" }}>
              Leistungen
            </p>
            <h2 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#F7F2EA" }}>
              Was ich für dich tue.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <Bot size={28} />,
                title: "AI Agent Building",
                text: "Maßgeschneiderte KI-Assistenten für konkrete Aufgaben — von der Terminverwaltung bis zur Mitgliederkommunikation.",
              },
              {
                icon: <Database size={28} />,
                title: "Datenkompetenz",
                text: "Ordnung und echten Nutzen aus deinen vorhandenen Daten gewinnen. Klarheit statt Datenberg.",
              },
              {
                icon: <Zap size={28} />,
                title: "Prozessautomatisierung",
                text: "Wiederkehrende Abläufe schlank und verlässlich gestalten — damit du dich auf die wesentlichen Dinge konzentrierst.",
              },
            ].map(({ icon, title, text }) => (
              <div
                key={title}
                className="p-8 rounded-2xl flex flex-col gap-4"
                style={{ background: "#1A5C43", border: "1px solid rgba(201,168,76,0.15)" }}
              >
                <div style={{ color: "#C9A84C" }}>{icon}</div>
                <h3 style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.5rem", color: "#F7F2EA" }}>
                  {title}
                </h3>
                <p style={{ color: "rgba(247,242,234,0.75)", fontWeight: 300, lineHeight: 1.7 }}>
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALERIE / REFERENZEN ─────────────────────────── */}
      <section id="referenzen" className="py-24 px-6 md:px-12"
        style={{ background: "#2D7A58" }}>
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-xs font-medium tracking-widest uppercase mb-4"
            style={{ color: "#E2C47A" }}>
            Referenzen & Projekte
          </p>
          <h2 className="mb-6" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#F7F2EA" }}>
            Gemeinsam Großes schaffen.
          </h2>
          <p className="max-w-lg mx-auto mb-12" style={{ color: "rgba(247,242,234,0.8)" }}>
            Hier entstehen bald Einblicke in abgeschlossene Projekte und Kundenstimmen.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-48 rounded-2xl flex items-center justify-center"
                style={{
                  background: "rgba(11,61,46,0.4)",
                  border: "1px dashed rgba(201,168,76,0.3)",
                }}
              >
                <Music size={32} style={{ color: "rgba(201,168,76,0.4)" }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── KONTAKT ──────────────────────────────────────── */}
      <section id="kontakt" className="py-24 px-6 md:px-12"
        style={{ background: "#0B3D2E" }}>
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs font-medium tracking-widest uppercase mb-4"
            style={{ color: "#3FBF9A" }}>
            Kontakt
          </p>
          <h2 className="mb-6" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#F7F2EA" }}>
            Lass uns sprechen.
          </h2>
          <p className="mb-10" style={{ color: "rgba(247,242,234,0.8)" }}>
            Du hast eine Idee, eine Frage oder möchtest einfach schauen, ob KI
            für deinen Verein sinnvoll ist? Schreib mir — ich antworte persönlich.
          </p>
          <a
            href="mailto:katharina.plodek@aiagentinzertifiziert.tech"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-medium transition-all"
            style={{ background: "#C9A84C", color: "#0B3D2E", fontSize: "1rem" }}
          >
            <Mail size={18} />
            Termin anfragen
          </a>
          <p className="mt-6 text-sm" style={{ color: "rgba(247,242,234,0.5)" }}>
            katharina.plodek@aiagentinzertifiziert.tech
          </p>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────── */}
      <footer className="py-8 px-6 text-center text-sm"
        style={{ background: "#071f17", color: "rgba(247,242,234,0.4)" }}>
        <p>© {new Date().getFullYear()} Katharina Plodek · KI für Menschen, nicht für Maschinen</p>
        <div className="mt-2 flex justify-center gap-6">
          <a href="/impressum" className="hover:text-gold-lt transition-colors"
            style={{ color: "rgba(247,242,234,0.4)" }}>Impressum</a>
          <a href="/datenschutz" className="hover:text-gold-lt transition-colors"
            style={{ color: "rgba(247,242,234,0.4)" }}>Datenschutz</a>
        </div>
      </footer>
    </main>
  );
}
