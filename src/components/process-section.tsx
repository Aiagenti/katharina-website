"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MessageSquare, Wrench, Sparkles } from "lucide-react";

const ease = [0.25, 1, 0.5, 1] as const;

const steps = [
  {
    num: "01",
    icon: <MessageSquare size={22} />,
    title: "Kostenloses Erstgespräch",
    text: "Wir sprechen über deine Situation, deinen Verein und deine Ziele. Völlig unverbindlich — ich lerne dich kennen.",
  },
  {
    num: "02",
    icon: <Wrench size={22} />,
    title: "Maßgeschneiderte Lösung",
    text: "Ich entwickle einen KI-Agenten, der exakt zu deinen Aufgaben und deinem Team passt. Keine Einheitslösung.",
  },
  {
    num: "03",
    icon: <Sparkles size={22} />,
    title: "Loslegen & Entlasten",
    text: "Dein Verein spart Zeit. Du behältst die volle Kontrolle — ich begleite dich, damit alles reibungslos läuft.",
  },
];

export function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-40px 0px" });

  return (
    <section className="py-28 px-6 md:px-12" style={{ background: "#FBFAF7" }}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.p
          className="text-xs font-medium tracking-widest uppercase mb-4 text-center"
          style={{ color: "#2D7A58" }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
          ref={containerRef}
        >
          Wie es funktioniert
        </motion.p>
        <motion.h2
          className="text-center mb-20"
          style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#0B3D2E" }}
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.65, delay: 0.1, ease }}
        >
          Drei Schritte zum Ziel.
        </motion.h2>

        {/* Steps */}
        <div className="relative grid md:grid-cols-3 gap-10 md:gap-6">
          {/* Connecting line (desktop) */}
          <div
            className="hidden md:block absolute top-9 left-[16%] right-[16%] h-px"
            style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.25), transparent)" }}
          >
            <motion.div
              className="h-full origin-left"
              style={{ background: "rgba(201,168,76,0.5)" }}
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 1.2, delay: 0.6, ease }}
            />
          </div>

          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              className="flex flex-col items-center md:items-start text-center md:text-left"
              initial={{ opacity: 0, y: 36 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
              transition={{ duration: 0.7, delay: 0.3 + i * 0.15, ease }}
            >
              {/* Icon circle */}
              <div
                className="relative w-[4.5rem] h-[4.5rem] rounded-full flex items-center justify-center mb-6 z-10"
                style={{ background: "#0B3D2E", color: "#C9A84C" }}
              >
                {step.icon}
                <span
                  className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold"
                  style={{ background: "#C9A84C", color: "#0B3D2E" }}
                >
                  {i + 1}
                </span>
              </div>

              <h3
                className="mb-3"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "1.45rem",
                  color: "#0B3D2E",
                  lineHeight: 1.2,
                }}
              >
                {step.title}
              </h3>
              <p style={{ color: "#5a5248", fontWeight: 300, lineHeight: 1.75, fontSize: "0.95rem" }}>
                {step.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
