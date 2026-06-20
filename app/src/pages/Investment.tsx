import { TrendingUp } from 'lucide-react';

export default function Investment() {
  return (
    <div className="min-h-[100dvh] flex items-center justify-center px-6">
      <div className="text-center max-w-lg">
        <TrendingUp className="mx-auto mb-6 text-[#00E5A0]" size={48} />
        <h1 className="font-display text-display-2 text-[#E8EDF5] mb-4">
          Investment Opportunity
        </h1>
        <p className="font-body text-body-large text-[#8B9DB8] mb-8">
          Capital flow analysis, second-order effects, and the AI infrastructure
          investment thesis. This page is coming soon.
        </p>
        <div className="inline-block px-4 py-2 rounded-lg bg-[rgba(0,229,160,0.12)] text-[#00E5A0] font-mono text-sm">
          Coming Soon
        </div>
      </div>
    </div>
  );
}
