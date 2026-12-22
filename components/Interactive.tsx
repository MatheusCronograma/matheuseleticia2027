"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Gift, Heart } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { date } from "../lib/wedding";
import Mark from "./Mark";
export function Header() {
  const [open, set] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
      }}
    >
      <a
        href="#inicio"
        aria-label="Matheus e Leticia"
        onClick={() => set(false)}
      >
        <Mark />
      </a>
      <button
        className="md:hidden"
        aria-label="Menu"
        aria-expanded={open}
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav
        className={open ? "flex" : "hidden md:flex"}
        onClick={() => set(false)}
      >
        <a href="#inicio">Início</a>
        <a href="#historia">Nossa história</a>
        <Link href="/presenca">Confirmar presença</Link>
        <a className="cta" href="#presentes">
          <Gift size={17} />
          Lista de presentes
        </a>
      </nav>
    </header>
  );
}
export function Clock() {
  const [seconds, set] = useState<number>();
  useEffect(() => {
    const tick = () =>
      set(Math.max(0, Math.ceil((Date.parse(date) - Date.now()) / 1000)));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <section className="clock">
      <small>Contagem regressiva</small>
      <div className="flex justify-center mt-5" role="timer">
        {["Dias", "Horas", "Minutos", "Segundos"].map((unit, i) => (
          <div key={unit}>
            <strong>
              {seconds === undefined
                ? "–"
                : String(
                    Math.floor(seconds / [86400, 3600, 60, 1][i]) %
                      [Infinity, 24, 60, 60][i],
                  ).padStart(2, "0")}
            </strong>
            {unit}
          </div>
        ))}
      </div>
    </section>
  );
}
export function Reveal({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={false}
      whileInView={reduce ? {} : { y: [12, 0], opacity: [0.65, 1] }}
      viewport={{ once: true }}
      transition={{ duration: 0.65 }}
    >
      {children}
    </motion.div>
  );
}
export function Divider() {
  return (
    <div className="divider">
      <Heart size={15} />
    </div>
  );
}
