import { Building2 } from 'lucide-react';

export default function Companies() {
  return (
    <div className="min-h-[100dvh] flex items-center justify-center px-6">
      <div className="text-center max-w-lg">
        <Building2 className="mx-auto mb-6 text-[#00D4FF]" size={48} />
        <h1 className="font-display text-display-2 text-[#E8EDF5] mb-4">
          Companies
        </h1>
        <p className="font-body text-body-large text-[#8B9DB8] mb-8">
          Comprehensive company database with cards, filters, and dependency maps.
          This page is coming soon.
        </p>
        <div className="inline-block px-4 py-2 rounded-lg bg-[rgba(0,212,255,0.12)] text-[#00D4FF] font-mono text-sm">
          Coming Soon
        </div>
      </div>
    </div>
  );
}
