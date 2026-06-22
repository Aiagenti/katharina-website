"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Bot, Database, Zap } from "lucide-react";

const ease = [0.25, 1, 0.5, 1] as const;

const services = [
  {
    num: "01",
    icon: <Bot size={26} />,
    title: "AI Agent Building",
    text: "Maßgeschneiderte KI-Assistenten für konkrete Aufgaben — von der Terminverwaltung bis zur Mitgliederkommunikation.",
    color: "#C9A84C",
  },
  {
    num: "02",
    icon: <Database size={26} />,
    title: "Datenkompetenz",
    text: "Ordnung und echten Nutzen aus deinen vorhandenen Daten gewinnen. Klarheit statt Datenberg.",
    color: "#2D7A58",
  },
  {
    num: "03",
    icon: <Zap size={26} />,
    title: "Prozessautomatisierung",
    text: "Wiederkehrende Abläufe schlank und verlässlich gestalten — damit du dich auf das Wesentliche konzentrierst.",
    color: "#C9A84C",
  },
];

function TiltCard({ service, delay }: { service: (typeof services)[0]; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px 0px" });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = ((e.clientX - cx) / (rect.width / 2)) * 7;
    const dy = ((e.clientY - cy) / (rect.height / 2)) * -7;
    setTilt({ x: dy, y: dx });
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 44 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 44 }}
      transition={{ duration: 0.7, delay, ease }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{
        perspective: "800px",
        transformStyle: "preserve-3d",
      }}
    >
      <motion.div
        animate={{ rotateX: tilt.x, rotateY: tilt.y }}
        transition={{ duration: 0.2, ease: "linear" }}
        className="p-8 rounded-2xl flex flex-col gap-5 h-full cursor-default"
        style={{
          background: "#FFFFFF",
          border: "1px solid rgba(11,61,46,0.09)",
          boxShadow: "0 2px 24px rgba(11,61,46,0.05)",
          transformStyle: "preserve-3d",
        }}
        whileHover={{
          boxShadow: "0 16px 56px rgba(11,61,46,0.12)",
          y: -4,
        }}
      >
        {/* Number + icon row */}
        <div className="flex items-start justify-between">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center"
            style={{ background: `${service.color}18`, color: service.color }}
          >
            {service.icon}
          </div>
          <span
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "2.8rem",
              color: "rgba(11,61,46,0.08)",
              fontWeight: 700,
              lineHeight: 1,
            }}
          >
            {service.num}
          </span>
        </div>

        {/* Title */}
        <div>
          <div className="w-8 h-px mb-3" style={{ background: service.color }} />
          <h3
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "1.55rem",
              color: "#0B3D2E",
              lineHeight: 1.2,
            }}
          >
            {service.title}
          </h3>
        </div>

        {/* Text */}
        <p style={{ color: "#5a5248", fontWeight: 300, lineHeight: 1.75, fontSize: "0.95rem" }}>
          {service.text}
        </p>
      </motion.div>
    </motion.div>
  );
}

export function ServicesSection() {
  return (
    <section id="leistungen" className="py-28 px-6 md:px-12" style={{ background: "#F0EBE1" }}>
      <div className="max-w-5xl mx-auto">
        <ScrollLabel>Leistungen</ScrollLabel>

        <ScrollHeading>Was ich für dich tue.</ScrollHeading>

        <div className="grid md:grid-cols-3 gap-7 mt-16">
          {services.map((s, i) => (
            <TiltCard key={s.title} service={s} delay={i * 0.12} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ScrollLabel({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px 0px" });
  return (
    <motion.p
      ref={ref}
      className="text-xs font-medium tracking-widest uppercase mb-4"
      style={{ color: "#2D7A58" }}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.6, ease }}
    >
      {children}
    </motion.p>
  );
}

function ScrollHeading({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px 0px" });
  return (
    <motion.h2
      ref={ref}
      style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#0B3D2E" }}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.65, delay: 0.1, ease }}
    >
      {children}
    </motion.h2>
  );
}
