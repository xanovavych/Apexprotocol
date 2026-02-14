"use client";

import Link from "next/link";
import { Menu, X, Zap } from "lucide-react";
import { useState } from "react";

export const LandingHeader = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#1f1f2e] bg-[#030305]/80 backdrop-blur-md">
      <nav className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <Zap className="h-8 w-8 text-[#00f0ff]" />
          <span className="font-display text-xl font-bold tracking-wider">
            APEX PROTOCOL
          </span>
        </div>

        <div className="hidden items-center gap-8 md:flex">
          <a href="#games" className="text-sm font-medium hover:text-[#00f0ff]">
            Games
          </a>
          <a
            href="#features"
            className="text-sm font-medium hover:text-[#00f0ff]"
          >
            Features
          </a>
          <a
            href="#community"
            className="text-sm font-medium hover:text-[#00f0ff]"
          >
            Community
          </a>
        </div>

        <div className="hidden md:block">
          <Link href="#games" className="theme-btn-secondary px-6 py-2 text-sm">
            Start Playing
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-[#1f1f2e] bg-[#030305] p-6 md:hidden">
          <div className="flex flex-col gap-4">
            <a
              href="#games"
              onClick={() => setOpen(false)}
              className="text-lg font-medium"
            >
              Games
            </a>
            <a
              href="#features"
              onClick={() => setOpen(false)}
              className="text-lg font-medium"
            >
              Features
            </a>
            <a
              href="#community"
              onClick={() => setOpen(false)}
              className="text-lg font-medium"
            >
              Community
            </a>
            <Link
              href="#games"
              className="theme-btn-primary mt-2 px-4 py-3 text-center text-sm"
            >
              Start Playing
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
