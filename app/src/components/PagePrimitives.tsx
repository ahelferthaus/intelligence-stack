import type { ReactNode, CSSProperties } from 'react';

type PageShellProps = {
  children: ReactNode;
};

type PageHeroProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  accent?: string;
  children?: ReactNode;
};

type Metric = {
  value: string;
  label: string;
  sub?: string;
  color?: string;
};

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  accent?: string;
};

export function PageShell({ children }: PageShellProps) {
  return (
    <div className="bg-[#040B14] min-h-[100dvh]">
      {children}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  accent = '#00D4FF',
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden px-6 py-20 md:py-28">
      <div
        className="absolute inset-x-0 top-0 h-[420px] pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 70% 55% at 50% 0%, ${accent}24 0%, transparent 68%)`,
        }}
      />
      <div className="relative max-w-[1120px] mx-auto">
        <p className="font-mono text-overline uppercase mb-4" style={{ color: accent }}>
          {eyebrow}
        </p>
        <h1 className="font-display text-[38px] md:text-display-1 font-bold text-[#E8EDF5] max-w-[880px]">
          {title}
        </h1>
        <p className="font-body text-body-large text-[#8B9DB8] mt-6 max-w-[780px]">
          {subtitle}
        </p>
        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  accent = '#00D4FF',
}: SectionHeaderProps) {
  return (
    <div>
      {eyebrow && (
        <p className="font-mono text-overline uppercase mb-3" style={{ color: accent }}>
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-[28px] md:text-heading-1 font-bold text-[#E8EDF5]">
        {title}
      </h2>
      {subtitle && (
        <p className="font-body text-body text-[#8B9DB8] mt-3 max-w-[760px]">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function PageSection({ children }: PageShellProps) {
  return (
    <section className="px-6 py-16">
      <div className="section-divider mb-16" />
      <div className="max-w-[1120px] mx-auto">{children}</div>
    </section>
  );
}

export function GlassCard({
  children,
  className = '',
  style,
}: PageShellProps & { className?: string; style?: CSSProperties }) {
  return (
    <div className={`glass-card ${className}`} style={style}>
      {children}
    </div>
  );
}

export function MetricCard({ value, label, sub, color = '#00D4FF' }: Metric) {
  return (
    <GlassCard className="p-5">
      <p className="font-mono text-[28px] md:text-[34px] font-bold" style={{ color }}>
        {value}
      </p>
      <p className="font-body text-[14px] font-semibold text-[#E8EDF5] mt-2">
        {label}
      </p>
      {sub && (
        <p className="font-body text-body-small text-[#8B9DB8] mt-1">
          {sub}
        </p>
      )}
    </GlassCard>
  );
}

export function MetricGrid({ metrics }: { metrics: Metric[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric) => (
        <MetricCard key={`${metric.value}-${metric.label}`} {...metric} />
      ))}
    </div>
  );
}

export function Pill({ children, color = '#00D4FF' }: PageShellProps & { color?: string }) {
  return (
    <span
      className="inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-[0.08em]"
      style={{ color, backgroundColor: `${color}1f` }}
    >
      {children}
    </span>
  );
}
