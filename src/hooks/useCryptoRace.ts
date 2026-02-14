"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useGameStore } from "../store/useGameStore";
import type { Bet, Coin, CoinId, GamePhase } from "../types/cryptoRace";

const RACE_DURATION_MS = 30000;
const FINISH_GAIN_PERCENT = 0.05;

const COINS: Coin[] = [
  { id: "BTC", name: "Bitcoin", symbol: "BTCUSDT", color: "from-orange-500 to-yellow-400" },
  { id: "ETH", name: "Ethereum", symbol: "ETHUSDT", color: "from-cyan-500 to-blue-400" },
  { id: "SOL", name: "Solana", symbol: "SOLUSDT", color: "from-lime-400 to-emerald-400" },
  { id: "DOGE", name: "Dogecoin", symbol: "DOGEUSDT", color: "from-amber-400 to-orange-300" },
];

const emptyPriceMap = (): Record<CoinId, number | null> => ({
  BTC: null,
  ETH: null,
  SOL: null,
  DOGE: null,
});

const emptyPercentMap = (): Record<CoinId, number> => ({
  BTC: 0,
  ETH: 0,
  SOL: 0,
  DOGE: 0,
});

const streamUrl =
  "wss://stream.binance.com:9443/stream?streams=btcusdt@ticker/ethusdt@ticker/solusdt@ticker/dogeusdt@ticker";

const toCoinId = (symbol: string): CoinId | null => {
  switch (symbol) {
    case "BTCUSDT":
      return "BTC";
    case "ETHUSDT":
      return "ETH";
    case "SOLUSDT":
      return "SOL";
    case "DOGEUSDT":
      return "DOGE";
    default:
      return null;
  }
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

export const useCryptoRace = () => {
  const [phase, setPhase] = useState<GamePhase>("LOBBY");
  const walletBalance = useGameStore((state) => state.walletBalance);
  const adjustWalletBalance = useGameStore((state) => state.adjustWalletBalance);
  const [bet, setBet] = useState<Bet>({ coinId: null, amount: 50 });
  const [startPrices, setStartPrices] = useState<Record<CoinId, number | null>>(emptyPriceMap());
  const [currentPrices, setCurrentPrices] = useState<Record<CoinId, number | null>>(emptyPriceMap());
  const [percentChanges, setPercentChanges] = useState<Record<CoinId, number>>(emptyPercentMap());
  const [winner, setWinner] = useState<CoinId | null>(null);
  const [timeLeftMs, setTimeLeftMs] = useState(RACE_DURATION_MS);

  const wsRef = useRef<WebSocket | null>(null);
  const endGuardRef = useRef(false);
  const raceStartRef = useRef<number | null>(null);
  const currentPricesRef = useRef<Record<CoinId, number | null>>(emptyPriceMap());
  const startPricesRef = useRef<Record<CoinId, number | null>>(emptyPriceMap());

  const updatePercentChanges = useCallback(
    (prices: Record<CoinId, number | null>, starts: Record<CoinId, number | null>) => {
      const next: Record<CoinId, number> = {
        BTC: 0,
        ETH: 0,
        SOL: 0,
        DOGE: 0,
      };
      (Object.keys(starts) as CoinId[]).forEach((coinId) => {
        const start = starts[coinId];
        const current = prices[coinId];
        if (start && current) {
          next[coinId] = ((current - start) / start) * 100;
        }
      });
      setPercentChanges(next);
      return next;
    },
    []
  );

  const endRace = useCallback(
    (finalPercentChanges: Record<CoinId, number>) => {
      if (endGuardRef.current) return;
      endGuardRef.current = true;
      setPhase("RESULTS");
      const sorted = (Object.keys(finalPercentChanges) as CoinId[]).sort(
        (a, b) => finalPercentChanges[b] - finalPercentChanges[a]
      );
      const top = sorted[0] ?? null;
      if (bet.coinId && top) {
        adjustWalletBalance(bet.coinId === top ? bet.amount * 2 : -bet.amount);
      }
      setWinner(top);
    },
    [adjustWalletBalance, bet.amount, bet.coinId]
  );

  const connectSocket = useCallback(() => {
    if (wsRef.current) return;
    const ws = new WebSocket(streamUrl);
    wsRef.current = ws;
    ws.onmessage = (event) => {
      const payload = JSON.parse(event.data);
      const data = payload?.data ?? payload;
      const symbol = data?.s as string | undefined;
      const price = data?.c ? Number(data.c) : null;
      if (!symbol || !price) return;
      const coinId = toCoinId(symbol);
      if (!coinId) return;

      setCurrentPrices((prev) => {
        const next = { ...prev, [coinId]: price };
        currentPricesRef.current = next;
        return next;
      });
      setStartPrices((prev) => {
        if (prev[coinId]) return prev;
        const next = { ...prev, [coinId]: price };
        startPricesRef.current = next;
        return next;
      });
    };
    ws.onclose = () => {
      wsRef.current = null;
    };
  }, []);

  const disconnectSocket = useCallback(() => {
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (phase !== "RACE") return;
    connectSocket();
    raceStartRef.current = Date.now();
    endGuardRef.current = false;
    const timer = window.setInterval(() => {
      const start = raceStartRef.current ?? Date.now();
      const elapsed = Date.now() - start;
      const remaining = clamp(RACE_DURATION_MS - elapsed, 0, RACE_DURATION_MS);
      setTimeLeftMs(remaining);
      updatePercentChanges(currentPricesRef.current, startPricesRef.current);
    }, 150);

    const timeout = window.setTimeout(() => {
      const final = updatePercentChanges(currentPricesRef.current, startPricesRef.current);
      endRace(final);
    }, RACE_DURATION_MS);

    return () => {
      window.clearInterval(timer);
      window.clearTimeout(timeout);
    };
  }, [connectSocket, endRace, phase, updatePercentChanges]);

  useEffect(() => {
    if (phase === "RESULTS") {
      disconnectSocket();
      return;
    }
    if (phase === "LOBBY") {
      disconnectSocket();
    }
  }, [disconnectSocket, phase]);

  const progress = useMemo(() => {
    const next: Record<CoinId, number> = {
      BTC: 0,
      ETH: 0,
      SOL: 0,
      DOGE: 0,
    };
    (Object.keys(percentChanges) as CoinId[]).forEach((coinId) => {
      const percent = percentChanges[coinId];
      next[coinId] = clamp((percent / FINISH_GAIN_PERCENT) * 100, 0, 100);
    });
    return next;
  }, [percentChanges]);

  const startRace = useCallback(() => {
    if (!bet.coinId || bet.amount <= 0 || bet.amount > walletBalance) return;
    setPhase("RACE");
    setWinner(null);
    setStartPrices((prev) => {
      const current = { ...prev };
      (Object.keys(currentPrices) as CoinId[]).forEach((coinId) => {
        if (current[coinId] === null && currentPrices[coinId]) {
          current[coinId] = currentPrices[coinId];
        }
      });
      startPricesRef.current = current;
      return current;
    });
    setTimeLeftMs(RACE_DURATION_MS);
  }, [bet.amount, bet.coinId, currentPrices, walletBalance]);

  const resetRace = useCallback(() => {
    setPhase("LOBBY");
    setStartPrices(emptyPriceMap());
    setCurrentPrices(emptyPriceMap());
    setPercentChanges(emptyPercentMap());
    setWinner(null);
    setTimeLeftMs(RACE_DURATION_MS);
    currentPricesRef.current = emptyPriceMap();
    startPricesRef.current = emptyPriceMap();
  }, []);

  const setBetAmount = useCallback((amount: number) => {
    setBet((prev) => ({ ...prev, amount }));
  }, []);

  const setBetCoin = useCallback((coinId: CoinId) => {
    setBet((prev) => ({ ...prev, coinId }));
  }, []);

  return {
    coins: COINS,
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
  };
};
