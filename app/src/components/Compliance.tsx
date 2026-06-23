import { DISCLAIMERS } from '@/data/disclaimers';

// Small per-exhibit micro-disclaimer to place under any company list/diagram.
export function IllustrativeNote({ className = '' }: { className?: string }) {
  return (
    <p className={`font-body text-[11px] leading-relaxed text-[#4A5E78] italic ${className}`}>
      {DISCLAIMERS.illustrative}
    </p>
  );
}

// Caveat to place under projections / forecasts.
export function ForwardLookingNote({ className = '' }: { className?: string }) {
  return (
    <p className={`font-body text-[11px] leading-relaxed text-[#4A5E78] ${className}`}>
      {DISCLAIMERS.forwardLooking}
    </p>
  );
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
    <p className={`font-body text-[12px] leading-relaxed text-[#4A5E78] ${className}`}>
      {DISCLAIMERS.footer}
    </p>
  );
}
