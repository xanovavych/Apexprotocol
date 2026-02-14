"use client";

import { Coins, Flame, PawPrint, Zap } from "lucide-react";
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

interface BettingFormProps {
  coins: Coin[];
  walletBalance: number;
  betAmount: number;
  selectedCoin: CoinId | null;
  onSelectCoin: (coinId: CoinId) => void;
  onBetAmountChange: (amount: number) => void;
  onStart: () => void;
}

export const BettingForm = ({
  coins,
  walletBalance,
  betAmount,
  selectedCoin,
  onSelectCoin,
  onBetAmountChange,
  onStart,
}: BettingFormProps) => {
  const canStart = selectedCoin && betAmount > 0 && betAmount <= walletBalance;

  return (
    <div className="theme-card flex flex-col gap-6 p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="theme-label">Wallet Balance</p>
          <p className="text-2xl font-semibold text-white">
            ${walletBalance.toFixed(2)}
          </p>
        </div>
        <div className="theme-pill">Betting Terminal</div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {coins.map((coin) => {
          const Icon = coinIcon(coin.id);
          const active = selectedCoin === coin.id;
          return (
            <button
              key={coin.id}
              type="button"
              onClick={() => onSelectCoin(coin.id)}
              className={`flex items-center gap-3 border px-4 py-3 transition ${
                active
                  ? "border-[#00f0ff] bg-[#00f0ff]/10 text-white"
                  : "border-[#1f1f2e] bg-[#0a0a0f] text-slate-200 hover:border-[#00f0ff]"
              }`}
            >
              <span
                className={`rounded-xl bg-gradient-to-r ${coin.color} p-2 text-slate-950`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-semibold">{coin.name}</p>
                <p className="text-xs text-slate-400">{coin.id}</p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <label className="flex flex-1 flex-col gap-2">
          <span className="theme-label">Bet Amount</span>
          <input
            type="number"
            min={1}
            step={1}
            max={walletBalance}
            value={betAmount}
            onChange={(event) => onBetAmountChange(Number(event.target.value))}
            className="theme-input"
          />
        </label>
        <button
          type="button"
          onClick={onStart}
          disabled={!canStart}
          className={`h-[52px] px-6 text-sm ${canStart ? "theme-btn-primary" : "theme-btn-disabled"}`}
        >
          Start Race
        </button>
      </div>
    </div>
  );
};
