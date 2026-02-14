"use client";

import Link from "next/link";
import { MoonRocketArena } from "../../components/MoonRocketArena";

export default function MoonRocketPage() {
  return (
    <main className="theme-shell">
      <div className="theme-content flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <Link href="/" className="theme-back w-fit">
            Back to Hub
          </Link>
          <p className="theme-kicker">To the moon or ngmi</p>
          <h1 className="theme-title">Crash Rocket</h1>
          <p className="theme-subtitle text-sm">
            Ride the multiplier until Bitcoin dips $25 from launch. Eject before
            the crash.
          </p>
        </div>

        <MoonRocketArena />
      </div>
    </main>
  );
}
