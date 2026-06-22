"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Mail, ChevronDown } from "lucide-react";

const ease = [0.25, 1, 0.5, 1] as const;

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay, ease },
});

const NOTES = ["♩", "♪", "♫", "♬", "♩", "♪"];

export function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 overflow-hidden"
      style={{ background: "linear-gradient(155deg, #FBFAF7 55%, #EDF5F0 100%)" }}
    >
      {/* Ambient orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute"
          style={{
            top: "8%", right: "4%",
            width: 420, height: 420, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(201,168,76,0.09) 0%, transparent 68%)",
          }}
          animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute"
          style={{
            bottom: "12%", left: "2%",
            width: 320, height: 320, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(45,122,88,0.07) 0%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.12, 1], opacity: [0.6, 0.9, 0.6] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </div>

      {/* Floating musical notes */}
      {NOTES.map((note, i) => (
        <motion.span
          key={i}
          className="absolute select-none pointer-events-none"
          style={{
            left: `${8 + i * 16}%`,
            bottom: "15%",
            fontSize: `${1 + (i % 3) * 0.4}rem`,
            color: i % 2 === 0 ? "rgba(201,168,76,0.18)" : "rgba(45,122,88,0.12)",
            fontFamily: "serif",
          }}
          animate={{
            y: [0, -80 - i * 20, -180 - i * 20],
            opacity: [0, 0.8, 0],
            rotate: [-5 + i * 3, 5 - i * 2, -8 + i * 4],
          }}
          transition={{
            duration: 5 + i * 0.8,
            repeat: Infinity,
            delay: i * 1.1,
            ease: "easeOut",
          }}
        >
          {note}
        </motion.span>
      ))}

      {/* Logo banner */}
      <motion.div
        className="relative w-full max-w-lg mx-auto mb-12"
        {...fadeUp(0.1)}
      >
        <Image
          src="/logo-banner.png"
          alt="Katharina Plodek"
          width={800}
          height={200}
          className="w-full rounded-2xl"
          style={{ boxShadow: "0 16px 56px rgba(11,61,46,0.13)", border: "1px solid rgba(11,61,46,0.07)" }}
          priority
        />
      </motion.div>

      {/* Label */}
      <motion.p
        className="text-xs font-medium tracking-widest uppercase mb-5"
        style={{ color: "#2D7A58" }}
        {...fadeUp(0.35)}
      >
        Zertifizierte AI Agent Builderin
      </motion.p>

      {/* H1 — word stagger */}
      <motion.h1
        className="mb-7"
        style={{ fontSize: "clamp(3.2rem, 9vw, 6.5rem)", color: "#0B3D2E", lineHeight: 1.08 }}
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.12, delayChildren: 0.5 } },
        }}
      >
        {["Die", "Welt", "ist"].map((word) => (
          <motion.span
            key={word}
            className="inline-block mr-[0.25em]"
            variants={{
              hidden: { opacity: 0, y: 32 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease } },
            }}
          >
            {word}
          </motion.span>
        ))}
        <motion.em
          className="inline-block"
          style={{ color: "#C9A84C", fontStyle: "italic" }}
          variants={{
            hidden: { opacity: 0, y: 32, scale: 0.92 },
            visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.75, ease } },
          }}
        >
          Klang.
        </motion.em>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        className="max-w-lg mx-auto mb-11 text-lg"
        style={{ color: "#5a5248", fontFamily: "var(--font-dm-sans)", fontWeight: 300, lineHeight: 1.65 }}
        {...fadeUp(1.0)}
      >
        KI für Chöre & Musikvereine — gemacht für Menschen, nicht für Maschinen.
      </motion.p>

      {/* CTA */}
      <motion.a
        href="#kontakt"
        className="inline-flex items-center gap-2.5 px-9 py-4 rounded-full font-medium text-sm"
        style={{ background: "#0B3D2E", color: "#F7F2EA" }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, delay: 1.25, ease }}
        whileHover={{ scale: 1.04, boxShadow: "0 8px 32px rgba(11,61,46,0.28)" }}
        whileTap={{ scale: 0.97 }}
      >
        Termin anfragen
        <Mail size={15} />
      </motion.a>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        style={{ color: "rgba(11,61,46,0.28)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={22} />
        </motion.div>
      </motion.div>
    </section>
  );
}
