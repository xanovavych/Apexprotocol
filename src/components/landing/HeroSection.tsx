"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PlayCircle } from "lucide-react";
import styles from "../../app/landing.module.css";

export const HeroSection = () => {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden pt-20 text-center">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#bd00ff] opacity-10 blur-[120px]" />
      <div className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-[#00f0ff] opacity-5 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-8 inline-flex items-center gap-2 border border-[#1f1f2e] bg-[#0a0a0f]/50 px-3 py-1"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#ccff00]" />
          <span className="font-mono text-xs uppercase tracking-widest text-[#ccff00]">
            Protocol V2.0 Live
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="font-display mb-6 text-5xl font-bold uppercase leading-tight md:text-8xl"
        >
          Defy Gravity. <span className={styles.gradientText}>Mint Glory.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-[#888899] md:text-xl"
        >
          The world&apos;s most aggressive crypto gaming protocol. Instant
          payouts, verifiable fairness, and high-velocity excitement.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex flex-col items-center justify-center gap-4 md:flex-row"
        >
          <Link
            href="#games"
            className="theme-btn-primary w-full px-8 py-4 text-lg md:w-auto"
          >
            Start Playing
          </Link>
          <button
            type="button"
            className="theme-btn-secondary flex w-full items-center justify-center gap-2 px-8 py-4 text-lg md:w-auto"
          >
            <PlayCircle className="h-5 w-5" />
            Watch Demo
          </button>
        </motion.div>
      </div>
    </section>
  );
};
