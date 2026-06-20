import { Lightbulb } from 'lucide-react';

export default function Themes() {
  return (
    <div className="min-h-[100dvh] flex items-center justify-center px-6">
      <div className="text-center max-w-lg">
        <Lightbulb className="mx-auto mb-6 text-[#38BDF8]" size={48} />
        <h1 className="font-display text-display-2 text-[#E8EDF5] mb-4">
          Investment Themes
        </h1>
        <p className="font-body text-body-large text-[#8B9DB8] mb-8">
          Interactive investment theme cards with deep-dive analysis across
          power, semiconductors, grid, cooling, gas, and materials. This page is coming soon.
        </p>
        <div className="inline-block px-4 py-2 rounded-lg bg-[rgba(56,189,248,0.12)] text-[#38BDF8] font-mono text-sm">
          Coming Soon
        </div>
      </div>
    </div>
  );
}
