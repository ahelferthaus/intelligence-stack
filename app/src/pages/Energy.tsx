import { Zap } from 'lucide-react';

export default function Energy() {
  return (
    <div className="min-h-[100dvh] flex items-center justify-center px-6">
      <div className="text-center max-w-lg">
        <Zap className="mx-auto mb-6 text-[#FF6B35]" size={48} />
        <h1 className="font-display text-display-2 text-[#E8EDF5] mb-4">
          AI's Energy Problem
        </h1>
        <p className="font-body text-body-large text-[#8B9DB8] mb-8">
          Interactive visualizations of AI's power demand, grid interconnection queues,
          and energy solutions. This page is coming soon.
        </p>
        <div className="inline-block px-4 py-2 rounded-lg bg-[rgba(255,107,53,0.12)] text-[#FF6B35] font-mono text-sm">
          Coming Soon
        </div>
      </div>
    </div>
  );
}
