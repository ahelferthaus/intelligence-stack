import { DISCLAIMERS } from '@/data/disclaimers';

// Disclosures are kept clearly legible (size + contrast) so they read as
// "clear and prominent" — a repeated SEC website-exam finding is disclosures
// that are too small / low-contrast / buried.
const NOTE = 'font-body text-[12px] leading-relaxed text-[#9FB0C4]';

// Per-exhibit micro-disclaimer to place under any company list/diagram.
export function IllustrativeNote({ className = '' }: { className?: string }) {
  return <p className={`${NOTE} ${className}`}>{DISCLAIMERS.illustrative}</p>;
}

// Caveat to place under projections / forecasts.
export function ForwardLookingNote({ className = '' }: { className?: string }) {
  return <p className={`${NOTE} ${className}`}>{DISCLAIMERS.forwardLooking}</p>;
}

// Caveat for the ETF-proxy theme-correlation exhibit.
export function CorrelationNote({ className = '' }: { className?: string }) {
  return <p className={`${NOTE} ${className}`}>{DISCLAIMERS.correlationNote}</p>;
}

// "Key takeaways" callout box (an institutional editorial device).
export function KeyTakeaways({ items, accent = '#00D4FF' }: { items: string[]; accent?: string }) {
  return (
    <div className="glass-card p-6" style={{ borderColor: `${accent}33` }}>
      <p className="font-mono text-overline uppercase mb-4" style={{ color: accent }}>
        Key takeaways
      </p>
      <ul className="space-y-3">
        {items.map((it) => (
          <li key={it} className="flex gap-3 font-body text-[14px] text-[#C7D2E0] leading-relaxed">
            <span style={{ color: accent }}>—</span>
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Full persistent disclaimer text (footer + disclosures page).
export function DisclaimerBlock({ className = '' }: { className?: string }) {
  return (
    <p className={`font-body text-[12px] leading-relaxed text-[#9FB0C4] ${className}`}>
      {DISCLAIMERS.footer}
    </p>
  );
}
