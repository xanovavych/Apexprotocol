"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useGameStore } from "../store/useGameStore";

type MoonPhase = "BETTING" | "FLYING" | "CRASHED";

const EXP_GROWTH = 0.00009;
const CRASH_BUFFER_USD = 8;
const CRASH_BUFFER_PERCENT = 0.0005;
const HOUSE_EDGE = 0.02;
const MIN_CRASH_MULTIPLIER = 1.05;
const streamUrl = "wss://stream.binance.com:9443/ws/btcusdt@ticker";

const formatMultiplier = (value: number) => Number(value.toFixed(2));

const generateCrashMultiplier = () => {
  const roll = Math.random();
  const raw = (1 - HOUSE_EDGE) / (1 - roll);
  return Math.max(MIN_CRASH_MULTIPLIER, Number(raw.toFixed(2)));
};

const computeCrashPrice = (startPrice: number) => {
  const buffer = Math.max(CRASH_BUFFER_USD, startPrice * CRASH_BUFFER_PERCENT);
  return startPrice - buffer;
};

export const useMoonRocket = () => {
  const walletBalance = useGameStore((state) => state.walletBalance);
  const adjustWalletBalance = useGameStore((state) => state.adjustWalletBalance);
  const btcPrice = useGameStore((state) => state.btcPrice);
  const setBtcPrice = useGameStore((state) => state.setBtcPrice);

  const [phase, setPhase] = useState<MoonPhase>("BETTING");
  const [betAmount, setBetAmount] = useState(50);
  const [startPrice, setStartPrice] = useState<number | null>(null);
  const [crashPrice, setCrashPrice] = useState<number | null>(null);
  const [rocketMultiplier, setRocketMultiplier] = useState(1);
  const [lockedMultiplier, setLockedMultiplier] = useState<number | null>(null);
  const [didEject, setDidEject] = useState(false);

  const wsRef = useRef<WebSocket | null>(null);
  const priceRef = useRef<number | null>(null);
  const lastPriceAtRef = useRef<number | null>(null);
  const launchAtRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const crashGuardRef = useRef(false);
  const rocketMultiplierRef = useRef(1);
  const ejectGuardRef = useRef(false);
  const didEjectRef = useRef(false);
  const phaseRef = useRef<MoonPhase>("BETTING");
  const crashMultiplierRef = useRef<number | null>(null);

  const triggerCrash = useCallback(() => {
    if (crashGuardRef.current) return;
    crashGuardRef.current = true;
    if (!didEjectRef.current) {
      adjustWalletBalance(-betAmount);
    }
    phaseRef.current = "CRASHED";
    setPhase("CRASHED");
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, [adjustWalletBalance, betAmount]);

  const checkCrash = useCallback(
    (price: number) => {
      if (phaseRef.current !== "FLYING" || crashGuardRef.current) return;
      const crashMultiplier = crashMultiplierRef.current;
      if (crashMultiplier && rocketMultiplierRef.current >= crashMultiplier) {
        triggerCrash();
        return;
      }
      if (crashPrice !== null && price <= crashPrice) {
        triggerCrash();
      }
    },
    [crashPrice, triggerCrash]
  );

  useEffect(() => {
    if (wsRef.current) return;
    const ws = new WebSocket(streamUrl);
    wsRef.current = ws;
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      const price = data?.c ? Number(data.c) : null;
      if (!price) return;
      setBtcPrice(price);
      priceRef.current = price;
      lastPriceAtRef.current = Date.now();
      checkCrash(price);
    };
    ws.onclose = () => {
      wsRef.current = null;
    };
    return () => {
      ws.close();
    };
  }, [checkCrash, setBtcPrice]);

  useEffect(() => {
    const poll = window.setInterval(async () => {
      const last = lastPriceAtRef.current ?? 0;
      if (Date.now() - last < 2000) return;
      try {
        const response = await fetch(
          "https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT"
        );
        const data = await response.json();
        const price = data?.price ? Number(data.price) : null;
        if (!price) return;
        setBtcPrice(price);
        priceRef.current = price;
        lastPriceAtRef.current = Date.now();
        checkCrash(price);
      } catch {
        if (!priceRef.current) {
          const seed = 52000 + Math.random() * 1500;
          setBtcPrice(seed);
          priceRef.current = seed;
          lastPriceAtRef.current = Date.now();
        }
      }
    }, 2000);
    return () => window.clearInterval(poll);
  }, [checkCrash, setBtcPrice]);

  const startFlightLoop = useCallback(() => {
    const tick = () => {
      if (phaseRef.current !== "FLYING" || crashGuardRef.current) return;
      const start = launchAtRef.current ?? Date.now();
      const elapsed = Date.now() - start;
      const nextMultiplier = Math.exp(EXP_GROWTH * elapsed);
      const formatted = formatMultiplier(nextMultiplier);
      rocketMultiplierRef.current = formatted;
      setRocketMultiplier(formatted);
      if (priceRef.current !== null) {
        checkCrash(priceRef.current);
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [checkCrash]);

  const launch = useCallback(() => {
    if (phase !== "BETTING") return;
    if (!priceRef.current) return;
    if (betAmount <= 0 || betAmount > walletBalance) return;
    const entry = priceRef.current;
    setStartPrice(entry);
    setCrashPrice(computeCrashPrice(entry));
    crashMultiplierRef.current = generateCrashMultiplier();
    setRocketMultiplier(1);
    rocketMultiplierRef.current = 1;
    setLockedMultiplier(null);
    setDidEject(false);
    didEjectRef.current = false;
    crashGuardRef.current = false;
    ejectGuardRef.current = false;
    launchAtRef.current = Date.now();
    phaseRef.current = "FLYING";
    setPhase("FLYING");
    startFlightLoop();
  }, [betAmount, phase, startFlightLoop, walletBalance]);

  const eject = useCallback(() => {
    if (phase !== "FLYING" || crashGuardRef.current) return;
    if (ejectGuardRef.current) return;
    ejectGuardRef.current = true;
    const locked = rocketMultiplierRef.current;
    setLockedMultiplier(locked);
    setDidEject(true);
    didEjectRef.current = true;
    adjustWalletBalance(betAmount * locked);
  }, [adjustWalletBalance, betAmount, phase]);

  const reset = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setPhase("BETTING");
    phaseRef.current = "BETTING";
    setStartPrice(null);
    setCrashPrice(null);
    setRocketMultiplier(1);
    rocketMultiplierRef.current = 1;
    setLockedMultiplier(null);
    setDidEject(false);
    didEjectRef.current = false;
    crashGuardRef.current = false;
    ejectGuardRef.current = false;
    crashMultiplierRef.current = null;
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return {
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
  };
};
