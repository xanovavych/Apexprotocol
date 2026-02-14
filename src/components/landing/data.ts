import type { LucideIcon } from "lucide-react";
import { Rocket, Trophy, Activity, ShieldCheck, Zap, Globe, Users } from "lucide-react";

export interface LandingGameCard {
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
  cta: string;
  href: string;
  icon: LucideIcon;
  accent: "pink" | "violet" | "cyan";
}

export interface LandingFeature {
  title: string;
  description: string;
  icon: LucideIcon;
  color: "cyan" | "lime" | "violet" | "pink";
}

export const tickerItems = [
  ["+2.4 ETH", "WON BY 0x82...3f"],
  ["CRASHED", "AT 89.2x"],
  ["PREDICT", "LONG WIN 10s"],
  ["+0.5 BTC", "JACKPOT"],
  ["RACING", "HORSE #4 WINS"],
  ["+1200 SOL", "POOL PAID"],
];

export const gameCards: LandingGameCard[] = [
  {
    title: "Crash Rocket",
    description:
      "Ride the multiplier to the stratosphere. Eject before the engine fails. Pure risk, infinite reward.",
    metric: "8,294x",
    metricLabel: "Record Mult",
    cta: "Launch Now",
    href: "/moon-rocket",
    icon: Rocket,
    accent: "pink",
  },
  {
    title: "Crypto Derby",
    description:
      "Volatility is your racetrack. Bet on which asset pumps the hardest in real-time sprints.",
    metric: "98%",
    metricLabel: "Win Rate",
    cta: "Place Bet",
    href: "/race",
    icon: Trophy,
    accent: "violet",
  },
  {
    title: "Hyper Predict",
    description:
      "10 seconds. Long or Short. One simple choice for adrenaline junkies. Instant settlement.",
    metric: "10s",
    metricLabel: "Rounds",
    cta: "Predict Now",
    href: "/price-sniper",
    icon: Activity,
    accent: "cyan",
  },
];

export const features: LandingFeature[] = [
  {
    title: "Provably Fair",
    description: "Every round hash is verifiable on-chain. We do not trust, we verify.",
    icon: ShieldCheck,
    color: "cyan",
  },
  {
    title: "Instant Payouts",
    description: "No withdrawal queues. No waiting windows. Wins settle instantly.",
    icon: Zap,
    color: "lime",
  },
  {
    title: "Global Access",
    description: "Connect your wallet and play from anywhere.",
    icon: Globe,
    color: "violet",
  },
  {
    title: "Community Owned",
    description: "Token holders earn a share of protocol revenue.",
    icon: Users,
    color: "pink",
  },
];
