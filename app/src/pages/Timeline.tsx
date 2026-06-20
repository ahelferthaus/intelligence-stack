import { Clock } from 'lucide-react';

export default function Timeline() {
  return (
    <div className="min-h-[100dvh] flex items-center justify-center px-6">
      <div className="text-center max-w-lg">
        <Clock className="mx-auto mb-6 text-[#FBBF24]" size={48} />
        <h1 className="font-display text-display-2 text-[#E8EDF5] mb-4">
          Timeline
        </h1>
        <p className="font-body text-body-large text-[#8B9DB8] mb-8">
          A decade-long journey from cloud computing to physical AI — animated
          interactive timeline. This page is coming soon.
        </p>
        <div className="inline-block px-4 py-2 rounded-lg bg-[rgba(251,191,36,0.12)] text-[#FBBF24] font-mono text-sm">
          Coming Soon
        </div>
      </div>
    </div>
  );
}
