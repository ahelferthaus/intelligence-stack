import type { IllustrativeCompany } from '@/data/companies';
import { getLayer } from '@/data/layers';

// Renders one illustrative company. Deliberately shows only what the company
// does and why it illustrates its layer — no ratings, scores, or targets.
export default function CompanyCard({ company }: { company: IllustrativeCompany }) {
  const color = getLayer(company.layerId).color;
  return (
    <div
      className="glass-card p-4 transition-transform duration-200 hover:-translate-y-0.5"
      style={{ borderColor: `${color}24` }}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[12px] font-bold" style={{ color }}>
          {company.ticker}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.07em] text-[#4A5E78] text-right">
          {company.role}
        </span>
      </div>
      <p className="font-body text-[14px] font-semibold text-[#E8EDF5] mt-1">{company.name}</p>
      <p className="font-body text-[12px] text-[#8B9DB8] mt-2 leading-relaxed">{company.why}</p>
    </div>
  );
}
