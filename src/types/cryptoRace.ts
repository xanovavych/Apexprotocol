export type CoinId = "BTC" | "ETH" | "SOL" | "DOGE";

export interface Coin {
  id: CoinId;
  name: string;
  symbol: string;
  color: string;
}

export interface Bet {
  coinId: CoinId | null;
  amount: number;
}

export type GamePhase = "LOBBY" | "RACE" | "RESULTS";

export interface GameState {
  phase: GamePhase;
  walletBalance: number;
  bet: Bet;
  startPrices: Record<CoinId, number | null>;
  currentPrices: Record<CoinId, number | null>;
  percentChanges: Record<CoinId, number>;
  winner: CoinId | null;
  timeLeftMs: number;
}
