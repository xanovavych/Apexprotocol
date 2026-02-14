"use client";

import type { Coin, CoinId } from "../types/cryptoRace";

interface ResultsModalProps {
  winner: CoinId | null;
  betCoin: CoinId | null;
  betAmount: number;
  coins: Coin[];
  onRestart: () => void;
}

export const ResultsModal = ({ winner, betCoin, betAmount, coins, onRestart }: ResultsModalProps) => {
  const winnerCoin = coins.find((coin) => coin.id === winner);
  const isWin = winner && betCoin === winner;

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-[#030305]/80 px-4 backdrop-blur">
      <div className="theme-card w-full max-w-lg p-8 text-center">
        <p className="theme-label">Race Results</p>
        <h2 className="font-display mt-3 text-3xl font-semibold uppercase text-white">
          {isWin ? "Victory!" : "Signal Lost"}
        </h2>
        <p className="mt-2 text-sm text-[#b7b7c4]">
          {winnerCoin ? `${winnerCoin.name} surged ahead.` : "Market data timeout."}
        </p>

        <div className="theme-card-deep mt-6 px-6 py-4">
          <p className="text-sm text-[#888899]">Bet Amount</p>
          <p className="text-xl font-semibold text-white">${betAmount.toFixed(2)}</p>
        </div>

        <button
          type="button"
          onClick={onRestart}
          className="theme-btn-primary mt-6 w-full px-6 py-3 text-sm"
        >
          Race Again
        </button>
      </div>
    </div>
  );
};
