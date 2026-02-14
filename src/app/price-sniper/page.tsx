"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PriceSparkline } from "../../components/PriceSparkline";
import { usePriceSniper } from "../../hooks/usePriceSniper";

const formatPrice = (value: number | null) => {
  if (!value) return "--";
  return value.toLocaleString(undefined, {
    minimumFractionDigits: 4,
    maximumFractionDigits: 6,
  });
};

export default function PriceSniperPage() {
  const {
    phase,
    walletBalance,
    betAmount,
    direction,
    currentPrice,
    entryPrice,
    finalPrice,
    outcome,
    timeLeftMs,
    countdownPercent,
    priceHistory,
    setBetAmount,
    startRound,
    resetRound,
  } = usePriceSniper();

  const canPlay =
    currentPrice !== null &&
    betAmount > 0 &&
    betAmount <= walletBalance &&
    phase !== "ACTIVE";

  return (
    <main className="theme-shell">
      <div className="theme-content flex max-w-5xl flex-col gap-8">
        <div className="flex flex-col gap-3">
          <Link href="/" className="theme-back w-fit">
            Back to Hub
          </Link>
          <p className="theme-kicker">Long/Short fast game</p>
          <h1 className="theme-title">Hyper Predict</h1>
          <p className="theme-subtitle text-sm">
            Lock a direction for DOGE/USDT. Ten seconds. One decisive tick.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div className="theme-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="theme-label">Wallet Balance</p>
                <p className="text-2xl font-semibold text-white">
                  ${walletBalance.toFixed(2)}
                </p>
              </div>
              <div className="theme-pill">Precision Strike Terminal</div>
            </div>

            <div className="theme-card-deep mt-6 px-6 py-8 text-center">
              <p className="theme-label">DOGE / USDT</p>
              <p className="mt-2 text-4xl font-semibold text-white md:text-5xl">
                ${formatPrice(currentPrice)}
              </p>
              {phase === "ACTIVE" && (
                <p className="mt-2 text-xs uppercase tracking-[0.3em] text-[#ccff00]">
                  Locked {direction} at ${formatPrice(entryPrice)}
                </p>
              )}
            </div>

            <div className="theme-card-deep mt-4 px-4 py-4">
              <p className="theme-label">Live micro-trend</p>
              <div className="mt-3">
                <PriceSparkline data={priceHistory} />
              </div>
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
                <p className="theme-label">Time Left</p>
                <p className="text-lg font-semibold text-white">
                  {Math.ceil(timeLeftMs / 1000)}s
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <button
                type="button"
                disabled={!canPlay}
                onClick={() => startRound("LONG")}
                className={`h-[56px] px-6 text-sm ${canPlay ? "theme-btn-primary" : "theme-btn-disabled"}`}
              >
                LONG (Up)
              </button>
              <button
                type="button"
                disabled={!canPlay}
                onClick={() => startRound("SHORT")}
                className={`h-[56px] px-6 text-sm ${canPlay ? "theme-btn-danger" : "theme-btn-disabled"}`}
              >
                SHORT (Down)
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="theme-card p-6">
              <p className="theme-label">Countdown</p>
              <div className="mt-4 h-3 overflow-hidden rounded-full bg-[#13131b]">
                <motion.div
                  className="h-3 rounded-full bg-gradient-to-r from-[#ff003c] via-[#00f0ff] to-[#ccff00]"
                  animate={{ width: `${countdownPercent}%` }}
                  transition={{ type: "tween", duration: 0.2 }}
                />
              </div>
              <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#888899]">
                {phase === "ACTIVE" ? "Target locked" : "Awaiting command"}
              </p>
            </div>

            <div className="theme-card-deep p-6">
              <p className="theme-label">Settlement</p>
              <div className="mt-4 grid gap-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#888899]">Entry</span>
                  <span className="font-semibold text-white">
                    ${formatPrice(entryPrice)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#888899]">Final</span>
                  <span className="font-semibold text-white">
                    ${formatPrice(finalPrice)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#888899]">Outcome</span>
                  <span
                    className={`font-semibold ${
                      outcome === "WIN"
                        ? "text-[#ccff00]"
                        : outcome === "LOSE"
                          ? "text-[#ff003c]"
                          : "text-white"
                    }`}
                  >
                    {outcome ? outcome : "--"}
                  </span>
                </div>
              </div>

              {phase === "RESULT" && (
                <button
                  type="button"
                  onClick={resetRound}
                  className="theme-btn-secondary mt-6 w-full px-4 py-3 text-xs"
                >
                  New Round
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
