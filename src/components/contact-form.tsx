"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, Loader2, AlertCircle } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Bitte gib deinen Namen ein."),
  verein: z.string().min(2, "Bitte gib deinen Verein oder deine Organisation ein."),
  email: z.string().email("Bitte gib eine gültige E-Mail-Adresse ein."),
  nachricht: z.string().min(10, "Deine Nachricht sollte mindestens 10 Zeichen lang sein."),
});

type FormData = z.infer<typeof schema>;

const ease = [0.25, 1, 0.5, 1] as const;

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setStatus("loading");
    try {
      // TODO: Replace with your email API (e.g. Resend, Formspree, EmailJS)
      // Example: await fetch("/api/contact", { method: "POST", body: JSON.stringify(data) })
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Fallback: open mailto with pre-filled data
      const subject = encodeURIComponent(`Anfrage von ${data.name} (${data.verein})`);
      const body = encodeURIComponent(
        `Name: ${data.name}\nVerein/Organisation: ${data.verein}\nE-Mail: ${data.email}\n\nNachricht:\n${data.nachricht}`
      );
      window.open(`mailto:katharina.plodek@aiagentinzertifiziert.tech?subject=${subject}&body=${body}`);

      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <AnimatePresence mode="wait">
      {status === "success" ? (
        <motion.div
          key="success"
          className="flex flex-col items-center gap-6 py-12"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, ease }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1, type: "spring", stiffness: 200 }}
          >
            <CheckCircle size={56} className="text-green-400" />
          </motion.div>
          <div className="text-center">
            <h3
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "2rem",
                color: "#F7F2EA",
                marginBottom: "0.5rem",
              }}
            >
              Vielen Dank, {getValues("name").split(" ")[0]}!
            </h3>
            <p style={{ color: "rgba(247,242,234,0.7)", fontWeight: 300 }}>
              Ich melde mich bald persönlich bei dir.
            </p>
          </div>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={handleSubmit(onSubmit)}
          className="grid gap-5 w-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          noValidate
        >
          {/* Row: Name + Verein */}
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Name" error={errors.name?.message}>
              <input
                {...register("name")}
                placeholder="Dein Name"
                className="contact-input"
                autoComplete="name"
              />
            </Field>
            <Field label="Verein / Organisation" error={errors.verein?.message}>
              <input
                {...register("verein")}
                placeholder="z. B. Stadtchor Musterstadt"
                className="contact-input"
                autoComplete="organization"
              />
            </Field>
          </div>

          {/* E-Mail */}
          <Field label="E-Mail-Adresse" error={errors.email?.message}>
            <input
              {...register("email")}
              type="email"
              placeholder="deine@email.de"
              className="contact-input"
              autoComplete="email"
            />
          </Field>

          {/* Nachricht */}
          <Field label="Deine Nachricht" error={errors.nachricht?.message}>
            <textarea
              {...register("nachricht")}
              placeholder="Was beschäftigt dich? Was erhoffst du dir von KI für deinen Verein?"
              rows={5}
              className="contact-input resize-none"
            />
          </Field>

          {/* Submit */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            <motion.button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex items-center gap-2.5 px-9 py-4 rounded-full font-medium text-sm disabled:opacity-60"
              style={{ background: "#C9A84C", color: "#0B3D2E" }}
              whileHover={{ scale: 1.03, boxShadow: "0 8px 32px rgba(201,168,76,0.35)" }}
              whileTap={{ scale: 0.97 }}
            >
              {status === "loading" ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Wird gesendet…
                </>
              ) : (
                <>
                  Nachricht senden
                  <Send size={15} />
                </>
              )}
            </motion.button>
            <p style={{ color: "rgba(247,242,234,0.35)", fontSize: "0.8rem" }}>
              Ich antworte persönlich — kein Bot.
            </p>
          </div>

          {status === "error" && (
            <motion.p
              className="flex items-center gap-2 text-sm"
              style={{ color: "#f87171" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <AlertCircle size={15} />
              Etwas ist schiefgelaufen. Schreib mir direkt an katharina.plodek@aiagentinzertifiziert.tech
            </motion.p>
          )}
        </motion.form>
      )}
    </AnimatePresence>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        className="text-xs font-medium tracking-wide uppercase"
        style={{ color: "rgba(247,242,234,0.5)" }}
      >
        {label}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            className="text-xs flex items-center gap-1.5"
            style={{ color: "#fca5a5" }}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <AlertCircle size={11} />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
