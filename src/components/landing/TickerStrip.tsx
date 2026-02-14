import { tickerItems } from "./data";
import styles from "../../app/landing.module.css";

const accentClass = ["text-[#ccff00]", "text-[#ff003c]", "text-[#00f0ff]", "text-[#ccff00]", "text-[#bd00ff]", "text-[#ccff00]"];

export const TickerStrip = () => {
  const doubled = [...tickerItems, ...tickerItems];

  return (
    <section className="overflow-hidden border-y border-[#1f1f2e] bg-[#0a0a0f] py-4">
      <div className={styles.tickerTrack}>
        {doubled.map(([value, label], idx) => (
          <span key={`${value}-${idx}`} className="flex items-center gap-2 text-sm font-mono uppercase tracking-widest text-[#888899]">
            <span className={accentClass[idx % accentClass.length]}>{value}</span>
            <span>{label}</span>
          </span>
        ))}
      </div>
    </section>
  );
};
