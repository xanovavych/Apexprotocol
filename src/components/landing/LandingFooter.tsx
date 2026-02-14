export const LandingFooter = () => {
  return (
    <footer id="community" className="border-t border-[#1f1f2e] bg-[#0a0a0f] py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="mb-6 flex items-center gap-2">
              <span className="font-display text-xl font-bold tracking-wider text-[#00f0ff]">APEX</span>
            </div>
            <p className="max-w-xs text-[#888899]">
              The premier destination for high-frequency crypto gaming. Built for the bold.
            </p>
          </div>

          <div>
            <h5 className="font-display mb-6 font-bold uppercase">Protocol</h5>
            <ul className="flex flex-col gap-4 text-sm text-[#888899]">
              <li>
                <a href="#" className="hover:text-[#00f0ff]">
                  Smart Contracts
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#00f0ff]">
                  Audit Report
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#00f0ff]">
                  Bug Bounty
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-display mb-6 font-bold uppercase">Community</h5>
            <ul className="flex flex-col gap-4 text-sm text-[#888899]">
              <li>
                <a href="#" className="hover:text-[#00f0ff]">
                  Twitter / X
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#00f0ff]">
                  Discord
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#00f0ff]">
                  Telegram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between border-t border-[#1f1f2e] pt-8 text-xs text-[#888899] md:flex-row">
          <p>&copy; 2026 Apex Protocol. All rights reserved.</p>
          <p className="mt-4 md:mt-0">Built for Race Crypto</p>
        </div>
      </div>
    </footer>
  );
};
