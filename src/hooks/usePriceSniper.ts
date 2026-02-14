"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { UTCTimestamp } from "lightweight-charts";
import { useGameStore } from "../store/useGameStore";

type SniperPhase = "IDLE" | "ACTIVE" | "RESULT";
type SniperDirection = "LONG" | "SHORT";
type PricePoint = { time: UTCTimestamp; value: number };

const ROUND_DURATION_MS = 10000;
const streamUrl = "wss://stream.binance.com:9443/ws/dogeusdt@ticker";

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

export const usePriceSniper = () => {
  const [phase, setPhase] = useState<SniperPhase>("IDLE");
  const walletBalance = useGameStore((state) => state.walletBalance);
  const adjustWalletBalance = useGameStore((state) => state.adjustWalletBalance);
  const [betAmount, setBetAmount] = useState(50);
  const [direction, setDirection] = useState<SniperDirection | null>(null);
  const [currentPrice, setCurrentPrice] = useState<number | null>(null);
  const [entryPrice, setEntryPrice] = useState<number | null>(null);
  const [finalPrice, setFinalPrice] = useState<number | null>(null);
  const [outcome, setOutcome] = useState<"WIN" | "LOSE" | null>(null);
  const [timeLeftMs, setTimeLeftMs] = useState(ROUND_DURATION_MS);
  const [priceHistory, setPriceHistory] = useState<PricePoint[]>([]);

  const wsRef = useRef<WebSocket | null>(null);
  const currentPriceRef = useRef<number | null>(null);
  const lastPriceAtRef = useRef<number | null>(null);
  const roundStartRef = useRef<number | null>(null);
  const settleGuardRef = useRef(false);

  useEffect(() => {
    if (wsRef.current) return;
    const ws = new WebSocket(streamUrl);
    wsRef.current = ws;
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      const price = data?.c ? Number(data.c) : null;
      if (!price) return;
      setCurrentPrice(price);
      currentPriceRef.current = price;
      lastPriceAtRef.current = Date.now();
    };
    ws.onclose = () => {
      wsRef.current = null;
    };
    return () => {
      ws.close();
    };
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      const price = currentPriceRef.current;
      if (!price) return;
      const time = Math.floor(Date.now() / 1000) as UTCTimestamp;
      setPriceHistory((prev) => {
        const next = [...prev];
        if (next.length && next[next.length - 1].time === time) {
          next[next.length - 1] = { time, value: price };
        } else {
          next.push({ time, value: price });
        }
        if (next.length > 120) {
          next.splice(0, next.length - 120);
        }
        return next;
      });
    }, 300);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const poll = window.setInterval(async () => {
      const last = lastPriceAtRef.current ?? 0;
      if (Date.now() - last < 2000) return;
      try {
        const response = await fetch(
          "https://api.binance.com/api/v3/ticker/price?symbol=DOGEUSDT"
        );
        const data = await response.json();
        const price = data?.price ? Number(data.price) : null;
        if (!price) return;
        setCurrentPrice(price);
        currentPriceRef.current = price;
        lastPriceAtRef.current = Date.now();
      } catch {
        if (!currentPriceRef.current) {
          const seed = 0.12 + Math.random() * 0.04;
          setCurrentPrice(seed);
          currentPriceRef.current = seed;
          lastPriceAtRef.current = Date.now();
        }
      }
    }, 2000);
    return () => window.clearInterval(poll);
  }, []);

  const settleRound = useCallback(() => {
    if (settleGuardRef.current) return;
    settleGuardRef.current = true;
    const latest = currentPriceRef.current;
    if (!latest || !entryPrice || !direction) return;
    setFinalPrice(latest);
    const didWin =
      direction === "LONG" ? latest > entryPrice : latest < entryPrice;
    setOutcome(didWin ? "WIN" : "LOSE");
    adjustWalletBalance(didWin ? betAmount * 2 : -betAmount);
    setPhase("RESULT");
  }, [adjustWalletBalance, betAmount, direction, entryPrice]);

  useEffect(() => {
    if (phase !== "ACTIVE") return;
    roundStartRef.current = Date.now();
    settleGuardRef.current = false;
    const timer = window.setInterval(() => {
      const start = roundStartRef.current ?? Date.now();
      const elapsed = Date.now() - start;
      const remaining = clamp(ROUND_DURATION_MS - elapsed, 0, ROUND_DURATION_MS);
      setTimeLeftMs(remaining);
    }, 100);

    const timeout = window.setTimeout(() => {
      setTimeLeftMs(0);
      settleRound();
    }, ROUND_DURATION_MS);

    return () => {
      window.clearInterval(timer);
      window.clearTimeout(timeout);
    };
  }, [phase, settleRound]);

  const startRound = useCallback(
    (nextDirection: SniperDirection) => {
      if (phase === "ACTIVE") return;
      if (!currentPriceRef.current) return;
      if (betAmount <= 0 || betAmount > walletBalance) return;
      setDirection(nextDirection);
      setEntryPrice(currentPriceRef.current);
      setFinalPrice(null);
      setOutcome(null);
      setTimeLeftMs(ROUND_DURATION_MS);
      setPhase("ACTIVE");
    },
    [betAmount, phase, walletBalance]
  );

  const resetRound = useCallback(() => {
    setPhase("IDLE");
    setDirection(null);
    setEntryPrice(null);
    setFinalPrice(null);
    setOutcome(null);
    setTimeLeftMs(ROUND_DURATION_MS);
  }, []);

  const countdownPercent = useMemo(() => {
    if (phase === "RESULT") return 0;
    if (phase !== "ACTIVE") return 100;
    return clamp((timeLeftMs / ROUND_DURATION_MS) * 100, 0, 100);
  }, [phase, timeLeftMs]);

  return {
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
  };
};
