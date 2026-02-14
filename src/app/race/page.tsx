"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BettingForm } from "../../components/BettingForm";
import { RaceTrack } from "../../components/RaceTrack";
import { ResultsModal } from "../../components/ResultsModal";
import { useCryptoRace } from "../../hooks/useCryptoRace";

export default function RacePage() {
  const {
    coins,
    phase,
    walletBalance,
    bet,
    percentChanges,
    progress,
    startRace,
    resetRace,
    setBetAmount,
    setBetCoin,
    winner,
    timeLeftMs,
  } = useCryptoRace();

  return (
    <main className="theme-shell">
      <div className="theme-content flex flex-col gap-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-3"
        >
          <Link href="/" className="theme-back w-fit">
            Back to Hub
          </Link>
          <p className="theme-kicker">Bet on the fastest mover.</p>
          <h1 className="theme-title">Crypto Derby</h1>
          <p className="theme-subtitle text-sm">
            Live volatility drives each racer across the circuit.
          </p>
        </motion.div>

        {phase === "LOBBY" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid gap-8 lg:grid-cols-[1.1fr_1fr]"
          >
            <BettingForm
              coins={coins}
              walletBalance={walletBalance}
              betAmount={bet.amount}
              selectedCoin={bet.coinId}
              onSelectCoin={setBetCoin}
              onBetAmountChange={setBetAmount}
              onStart={startRace}
            />
            <RaceTrack
              coins={coins}
              progress={progress}
              percentChanges={percentChanges}
              phase={phase}
              timeLeftMs={timeLeftMs}
            />
          </motion.div>
        )}

        {phase !== "LOBBY" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid gap-8"
          >
            <RaceTrack
              coins={coins}
              progress={progress}
              percentChanges={percentChanges}
              phase={phase}
              timeLeftMs={timeLeftMs}
            />
          </motion.div>
        )}
      </div>

      {phase === "RESULTS" && (
        <ResultsModal
          winner={winner}
          betCoin={bet.coinId}
          betAmount={bet.amount}
          coins={coins}
          onRestart={resetRace}
        />
      )}
    </main>
  );
}
