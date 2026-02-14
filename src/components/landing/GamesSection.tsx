import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { gameCards } from "./data";
import styles from "../../app/landing.module.css";

const accentMap = {
  pink: {
    border: "hover:border-[#ff003c]",
    bg: "from-[#ff003c]/10",
    icon: "text-[#ff003c] bg-[#ff003c]/10",
    metric: "text-[#ff003c]",
  },
  violet: {
    border: "hover:border-[#bd00ff]",
    bg: "from-[#bd00ff]/10",
    icon: "text-[#bd00ff] bg-[#bd00ff]/10",
    metric: "text-[#bd00ff]",
  },
  cyan: {
    border: "hover:border-[#00f0ff]",
    bg: "from-[#00f0ff]/10",
    icon: "text-[#00f0ff] bg-[#00f0ff]/10",
    metric: "text-[#00f0ff]",
  },
};

export const GamesSection = () => {
  return (
    <section id="games" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="theme-kicker">Core Games</p>
            <h2 className="theme-title mt-4">Choose Your Arena</h2>
          </div>
          <Link href="/race" className="theme-btn-secondary inline-flex items-center gap-2 px-5 py-3 text-sm">
            View All Stats <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {gameCards.map((card) => {
            const Icon = card.icon;
            const accent = accentMap[card.accent];
            return (
              <article
                key={card.title}
                className={`group theme-card relative flex h-[500px] flex-col justify-between overflow-hidden p-8 transition duration-500 ${accent.border} ${styles.tiltCard}`}
              >
                <div className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${accent.bg} to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />

                <div className="relative z-10">
                  <div className={`mb-6 flex h-12 w-12 items-center justify-center rounded ${accent.icon}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display mb-2 text-3xl font-bold uppercase">{card.title}</h3>
                  <p className="text-sm leading-relaxed text-[#888899]">{card.description}</p>
                </div>

                <div className="relative z-10">
                  <div className="mb-6 flex items-end gap-2">
                    <span className="text-5xl font-bold text-white">{card.metric}</span>
                    <span className={`mb-2 text-xs uppercase tracking-wider text-[#888899] ${accent.metric}`}>{card.metricLabel}</span>
                  </div>
                  <Link href={card.href} className="theme-btn-secondary block w-full py-4 text-center text-sm">
                    {card.cta}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
