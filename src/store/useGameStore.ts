"use client";

import { create } from "zustand";

interface GameStore {
  walletBalance: number;
  btcPrice: number | null;
  setWalletBalance: (balance: number) => void;
  adjustWalletBalance: (delta: number) => void;
  setBtcPrice: (price: number | null) => void;
}

export const useGameStore = create<GameStore>((set) => ({
  walletBalance: 1000,
  btcPrice: null,
  setWalletBalance: (balance) => set({ walletBalance: balance }),
  adjustWalletBalance: (delta) =>
    set((state) => ({ walletBalance: state.walletBalance + delta })),
  setBtcPrice: (price) => set({ btcPrice: price }),
}));
