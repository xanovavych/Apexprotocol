import Link from "next/link";

export const CtaSection = () => {
  return (
    <section className="relative overflow-hidden py-32 text-center">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00f0ff] opacity-10 blur-[150px]" />
      <div className="relative z-10 mx-auto max-w-4xl px-6">
        <h2 className="font-display mb-8 text-5xl font-bold uppercase leading-none md:text-7xl">Ready to Ascend?</h2>
        <p className="mx-auto mb-12 max-w-2xl text-xl text-[#888899]">
          Join thousands of players on the most intense crypto gaming platform. Connect wallet and start your run.
        </p>
        <Link href="/race" className="theme-btn-primary inline-block px-12 py-5 text-xl">
          Connect &amp; Play
        </Link>
      </div>
    </section>
  );
};
