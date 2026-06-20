import { Shield } from 'lucide-react';

export default function AboutPWRX() {
  return (
    <div className="min-h-[100dvh] flex items-center justify-center px-6">
      <div className="text-center max-w-lg">
        <Shield className="mx-auto mb-6 text-[#00D4FF]" size={48} />
        <h1 className="font-display text-display-2 text-[#E8EDF5] mb-4">
          About PWRX
        </h1>
        <p className="font-body text-body-large text-[#8B9DB8] mb-8">
          PWRX ETF — diversified exposure to the companies enabling AI's physical
          infrastructure. Learn about the fund's strategy, holdings, and philosophy.
          This page is coming soon.
        </p>
        <div className="inline-block px-4 py-2 rounded-lg bg-[rgba(0,212,255,0.12)] text-[#00D4FF] font-mono text-sm">
          Coming Soon
        </div>
      </div>
    </div>
  );
}
