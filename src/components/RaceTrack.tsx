"use client";

import { motion } from "framer-motion";
import { Coins, Flame, PawPrint, Zap } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { Coin, CoinId } from "../types/cryptoRace";

const coinIcon = (coinId: CoinId) => {
  switch (coinId) {
    case "BTC":
      return Coins;
    case "ETH":
      return Flame;
    case "SOL":
      return Zap;
    case "DOGE":
      return PawPrint;
    default:
      return Coins;
  }
};

interface RaceTrackProps {
  coins: Coin[];
  progress: Record<CoinId, number>;
  percentChanges: Record<CoinId, number>;
  phase: "LOBBY" | "RACE" | "RESULTS";
  timeLeftMs: number;
}

export const RaceTrack = ({ coins, progress, percentChanges, phase, timeLeftMs }: RaceTrackProps) => {
  const [commentaryIndex, setCommentaryIndex] = useState(0);
  const raceCommentary = useMemo(() => {
    const percentValues = Object.values(percentChanges).map((value) => Math.abs(value));
    const maxAbs = percentValues.length ? Math.max(...percentValues) : 0;
    if (phase === "LOBBY") {
      return [
        "Racers are warming up on the grid.",
        "Liquidity is pooling before the horn.",
        "Engines primed. Volatility on standby.",
      ];
    }
    if (phase === "RESULTS") {
      return [
        "Photo finish locked. Calculating the winner.",
        "Tape review underway. Settle the bets.",
        "Crowd holds its breath for the verdict.",
      ];
    }
    if (timeLeftMs <= 6000) {
      return [
        "Final sprint. Every tick counts now.",
        "Last stretch: watch the late surge.",
        "Finish line in sight. Momentum decides.",
      ];
    }
    if (maxAbs < 0.004) {
      return [
        "Racers are coiling. Micro-moves on deck.",
        "The pack is tight. Volatility building.",
        "Silent stretch. Tension climbing.",
      ];
    }
    if (maxAbs < 0.02) {
      return [
        "Micro-ticks ripple across the circuit.",
        "Momentum is testing the field.",
        "Small bursts flicker. Stay sharp.",
      ];
    }
    return [
      "Momentum is surging. The field stretches.",
      "Breakaway forming. Watch the leaders.",
      "Volatility spike. The chase heats up.",
    ];
  }, [percentChanges, phase, timeLeftMs]);

  useEffect(() => {
    setCommentaryIndex(0);
  }, [raceCommentary]);

  useEffect(() => {
    if (raceCommentary.length <= 1) return;
    const interval = window.setInterval(() => {
      setCommentaryIndex((prev) => (prev + 1) % raceCommentary.length);
    }, 4200);
    return () => window.clearInterval(interval);
  }, [raceCommentary.length]);

  return (
    <div className="theme-card p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="theme-label">Volatility Track</p>
          <p className="font-display text-lg font-semibold uppercase text-white">Neon Sprint Circuit</p>
        </div>
        <div className="theme-pill">
          {phase === "RACE" ? `Time Left ${Math.ceil(timeLeftMs / 1000)}s` : "Awaiting Signal"}
        </div>
      </div>

      <div className="theme-card-deep mb-6 px-4 py-3">
        <p className="theme-label">Race commentary</p>
        <p className="mt-1 text-sm text-[#d6d6df]">{raceCommentary[commentaryIndex]}</p>
      </div>

      <div className="flex flex-col gap-5">
        {coins.map((coin) => {
          const Icon = coinIcon(coin.id);
          const progressValue = progress[coin.id];
          const percent = percentChanges[coin.id];
          return (
            <div key={coin.id} className="theme-card-deep relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,240,255,0.08),_transparent_60%)]" />
              <div className="relative flex items-center gap-4 px-4 py-4">
                <div className={`rounded-xl bg-gradient-to-r ${coin.color} p-2 text-slate-950`}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="w-24">
                  <p className="text-sm font-semibold text-white">{coin.name}</p>
                  <p className="text-xs text-slate-400">{coin.id}</p>
                </div>
                <div className="flex-1">
                  <div className="relative h-3 w-full overflow-hidden rounded-full bg-[#13131b]">
                    <div
                      className={`jitter-band absolute inset-0 bg-gradient-to-r ${coin.color}`}
                      style={{ opacity: Math.min(0.7, 0.25 + Math.abs(percent) / 0.08) }}
                    />
                    <motion.div
                      className={`absolute left-0 top-0 h-3 rounded-full bg-gradient-to-r ${coin.color} shadow-[0_0_15px_rgba(34,211,238,0.4)]`}
                      animate={{ width: `${progressValue}%` }}
                      transition={{ type: "spring", stiffness: 120, damping: 20 }}
                    />
                    <div className="pointer-events-none absolute right-2 top-1/2 h-6 w-[2px] -translate-y-1/2 bg-[#bd00ff]/80" />
                  </div>
                </div>
                <div className="w-20 text-right">
                  <p className={`text-sm font-semibold ${percent >= 0 ? "text-emerald-300" : "text-rose-300"}`}>
                    {percent >= 0 ? "+" : ""}
                    {percent.toFixed(3)}%
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
