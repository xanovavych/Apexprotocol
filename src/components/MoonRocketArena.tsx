"use client";

import { motion } from "framer-motion";
import { useMoonRocket } from "../hooks/useMoonRocket";

const formatPrice = (value: number | null) => {
  if (!value) return "--";
  return value.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

export const MoonRocketArena = () => {
  const {
    phase,
    betAmount,
    walletBalance,
    btcPrice,
    startPrice,
    crashPrice,
    rocketMultiplier,
    lockedMultiplier,
    didEject,
    setBetAmount,
    launch,
    eject,
    reset,
  } = useMoonRocket();

  const distanceToCrash =
    btcPrice !== null && crashPrice !== null ? btcPrice - crashPrice : null;
  const danger =
    phase === "FLYING" && distanceToCrash !== null && distanceToCrash <= 10;
  const crashed = phase === "CRASHED";
  const flightProgress = Math.min(1, Math.max(0, (rocketMultiplier - 1) / 6));
  const rocketX = 20 + flightProgress * 140;
  const rocketY = 100 - flightProgress * 70;

  const canLaunch =
    phase === "BETTING" &&
    btcPrice !== null &&
    betAmount > 0 &&
    betAmount <= walletBalance;

  const mainButtonLabel =
    phase === "BETTING" ? "LAUNCH" : phase === "FLYING" ? "EJECT" : "NEW ROUND";

  const mainButtonAction =
    phase === "BETTING" ? launch : phase === "FLYING" ? eject : reset;

  const mainDisabled =
    (phase === "BETTING" && !canLaunch) || (phase === "FLYING" && didEject);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
      <div className="theme-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="theme-label">Wallet Balance</p>
            <p className="text-2xl font-semibold text-white">
              ${walletBalance.toFixed(2)}
            </p>
          </div>
          <div className="theme-pill">Lunar Launch Terminal</div>
        </div>

        <div className="theme-card-deep mt-6 px-6 py-8 text-center">
          <p className="theme-label">BTC / USDT</p>
          <p className="mt-2 text-4xl font-semibold text-white md:text-5xl">
            ${formatPrice(btcPrice)}
          </p>
          {phase === "FLYING" && (
            <p className="mt-2 text-xs uppercase tracking-[0.3em] text-[#ccff00]">
              Crash threshold ${formatPrice(crashPrice)}
            </p>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
          <label className="flex flex-1 flex-col gap-2">
            <span className="theme-label">Bet Amount</span>
            <input
              type="number"
              min={1}
              step={1}
              max={walletBalance}
              value={betAmount}
              onChange={(event) => setBetAmount(Number(event.target.value))}
              className="theme-input"
            />
          </label>
          <div className="theme-card-deep px-4 py-3 text-center">
            <p className="theme-label">Mode</p>
            <p className="text-lg font-semibold text-white">Moon Rocket</p>
          </div>
        </div>

        <button
          type="button"
          disabled={mainDisabled}
          onClick={mainButtonAction}
          className={`mt-6 h-[60px] w-full px-6 text-sm ${
            mainDisabled
              ? "theme-btn-disabled"
              : phase === "FLYING"
                ? "theme-btn-danger"
                : "theme-btn-primary"
          }`}
        >
          {mainButtonLabel}
        </button>
        {phase === "FLYING" && didEject && lockedMultiplier && (
          <p className="mt-3 text-center text-xs uppercase tracking-[0.3em] text-[#ccff00]">
            Cashed out at {lockedMultiplier.toFixed(2)}x
          </p>
        )}
        {phase === "CRASHED" && (
          <p className="mt-3 text-center text-xs uppercase tracking-[0.3em] text-[#ff003c]">
            Rocket exploded
          </p>
        )}
      </div>

      <div className="flex flex-col gap-6">
        <motion.div
          animate={
            crashed
              ? { x: [0, -10, 8, -6, 0], y: [0, 4, -3, 2, 0] }
              : danger
                ? { x: [0, -5, 5, 0] }
                : { x: 0, y: 0 }
          }
          transition={
            crashed
              ? { duration: 0.5 }
              : danger
                ? { duration: 0.4, repeat: Infinity }
                : { duration: 0.2 }
          }
          className="theme-card p-6"
        >
          <div className="flex items-center justify-between">
            <p className="theme-label">Rocket Status</p>
            <p className="text-xs uppercase tracking-[0.2em] text-[#888899]">
              {phase === "FLYING" ? (danger ? "Danger" : "Stable") : "Standby"}
            </p>
          </div>
          <div className="theme-card-deep relative mt-6 h-64 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.08),_transparent_60%)]" />
            <div className="absolute left-6 top-10 h-40 w-40 rounded-full bg-amber-400/10 blur-3xl" />
            <div className="absolute inset-x-6 bottom-8 h-px bg-gradient-to-r from-transparent via-slate-700/80 to-transparent" />
            <div className="absolute left-10 top-12 h-1 w-24 -rotate-12 bg-gradient-to-r from-cyan-400/40 to-transparent" />
            <motion.div
              className="absolute"
              animate={{ x: rocketX, y: rocketY, rotate: -25 }}
              transition={{ type: "spring", stiffness: 120, damping: 18 }}
            >
              <div className="absolute left-1 top-1/2 h-2 w-16 -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent via-cyan-400/60 to-cyan-200/90 blur-[1px]" />
              <div className="absolute -left-10 top-1/2 h-[6px] w-24 -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent via-fuchsia-400/40 to-cyan-300/60 blur-[2px]" />
              <svg
                width="110"
                height="110"
                viewBox="0 0 140 140"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g transform="rotate(90 70 70)">
                  <path
                    d="M70 18C88 34 98 56 98 82C98 102 87 118 70 124C53 118 42 102 42 82C42 56 52 34 70 18Z"
                    fill="#38BDF8"
                  />
                  <circle
                    cx="70"
                    cy="70"
                    r="16"
                    fill="#0F172A"
                    stroke="#FBBF24"
                    strokeWidth="4"
                  />
                  <path
                    d="M50 100L34 118"
                    stroke="#F59E0B"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M90 100L106 118"
                    stroke="#F59E0B"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M70 124C74 132 82 138 92 140"
                    stroke="#F97316"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M70 124C66 132 58 138 48 140"
                    stroke="#F97316"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </g>
              </svg>
            </motion.div>
            {crashed && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0.9, 0] }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 bg-gradient-to-br from-white/60 via-amber-200/40 to-rose-400/40"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: [0, 1, 0], scale: [0.6, 1.3, 1.9] }}
                  transition={{ duration: 0.7 }}
                  className="absolute inset-0"
                >
                  <div className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-500/40 blur-2xl" />
                  <div className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full border border-amber-300/80" />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 0, y: 0, rotate: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    x: [-40, -60],
                    y: [10, 30],
                    rotate: [-10, -25],
                  }}
                  transition={{ duration: 0.7 }}
                  className="absolute left-1/2 top-1/2 h-3 w-10 rounded-full bg-amber-300/70"
                />
                <motion.div
                  initial={{ opacity: 0, x: 0, y: 0, rotate: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    x: [20, 50],
                    y: [-10, -30],
                    rotate: [12, 30],
                  }}
                  transition={{ duration: 0.7 }}
                  className="absolute left-1/2 top-1/2 h-2 w-8 rounded-full bg-rose-300/70"
                />
                <motion.div
                  initial={{ opacity: 0, x: 0, y: 0, rotate: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    x: [10, 45],
                    y: [15, 40],
                    rotate: [-8, -20],
                  }}
                  transition={{ duration: 0.7 }}
                  className="absolute left-1/2 top-1/2 h-2 w-6 rounded-full bg-rose-200/70"
                />
              </>
            )}
          </div>
          <div className="mt-4 flex flex-col items-center">
            <p className="text-4xl font-semibold text-white">
              {rocketMultiplier.toFixed(2)}x
            </p>
            {phase === "CRASHED" && (
              <p className="mt-2 text-xs uppercase tracking-[0.3em] text-rose-300">
                Crash
              </p>
            )}
          </div>
        </motion.div>

        <div className="theme-card-deep p-6">
          <p className="theme-label">Flight Dashboard</p>
          <div className="mt-4 grid gap-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#888899]">Start Price</span>
              <span className="font-semibold text-white">
                ${formatPrice(startPrice)}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#888899]">Live Price</span>
              <span className="font-semibold text-white">
                ${formatPrice(btcPrice)}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-rose-300">Crash Price</span>
              <span className="font-semibold text-rose-300">
                ${formatPrice(crashPrice)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
