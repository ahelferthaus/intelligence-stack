import { useMemo, useState, type ReactNode } from 'react';
import { Search } from 'lucide-react';
import { PageShell, PageHero, PageSection, SectionHeader } from '@/components/PagePrimitives';
import CompanyCard from '@/components/CompanyCard';
import { IllustrativeNote } from '@/components/Compliance';
import { companies, companyCount } from '@/data/companies';
import { cakeLayers, type LayerId } from '@/data/layers';
import { themes } from '@/data/themes';

type LayerFilter = 'all' | LayerId;

function Chip({
  active,
  onClick,
  color,
  children,
}: {
  active: boolean;
  onClick: () => void;
  color: string;
  children: ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className="rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.07em] transition-all"
      style={
        active
          ? { borderColor: color, backgroundColor: `${color}1f`, color }
          : { borderColor: 'rgba(0,212,255,0.10)', color: '#8B9DB8' }
      }
    >
      {children}
    </button>
  );
}

export default function Companies() {
  const [layer, setLayer] = useState<LayerFilter>('all');
  const [theme, setTheme] = useState<string>('all');
  const [query, setQuery] = useState('');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return companies.filter((c) => {
      const mLayer = layer === 'all' || c.layerId === layer;
      const mTheme = theme === 'all' || c.themeCodes.includes(theme);
      const mQuery =
        q.length === 0 || [c.ticker, c.name, c.role, c.why].join(' ').toLowerCase().includes(q);
      return mLayer && mTheme && mQuery;
    });
  }, [layer, theme, query]);

  return (
    <PageShell>
      <PageHero
        eyebrow="Illustrative examples"
        title="Companies across the five layers."
        subtitle="A teaching set of companies that illustrate each layer of the AI value chain and the innovation themes that run through it. These are examples to explain the framework — not recommendations, and not a list of holdings."
      />

      <PageSection>
        <SectionHeader
          eyebrow="Explore"
          title="Filter the examples"
          subtitle={`${companyCount} illustrative companies, organized by layer and by innovation theme.`}
        />

        <div className="mt-8 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#4A5E78]" size={18} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ticker, company, or role"
            className="w-full rounded-lg border border-[rgba(0,212,255,0.12)] bg-[rgba(8,16,30,0.72)] py-3 pl-11 pr-4 font-body text-[#E8EDF5] outline-none transition-colors placeholder:text-[#4A5E78] focus:border-[#00D4FF]"
          />
        </div>

        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#4A5E78] mt-6 mb-2">
          By layer
        </p>
        <div className="flex flex-wrap gap-2">
          <Chip active={layer === 'all'} onClick={() => setLayer('all')} color="#00D4FF">
            All layers
          </Chip>
          {cakeLayers
            .slice()
            .reverse()
            .map((l) => (
              <Chip key={l.id} active={layer === l.id} onClick={() => setLayer(l.id)} color={l.color}>
                {l.name}
              </Chip>
            ))}
        </div>

        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#4A5E78] mt-5 mb-2">
          By theme
        </p>
        <div className="flex flex-wrap gap-2">
          <Chip active={theme === 'all'} onClick={() => setTheme('all')} color="#8B9DB8">
            All themes
          </Chip>
          {themes.map((t) => (
            <Chip key={t.code} active={theme === t.code} onClick={() => setTheme(t.code)} color={t.color}>
              {t.name}
            </Chip>
          ))}
        </div>

        <p className="font-mono text-[11px] text-[#4A5E78] mt-6">{visible.length} shown</p>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {visible.map((c) => (
            <CompanyCard key={c.ticker} company={c} />
          ))}
        </div>
        {visible.length === 0 && (
          <p className="font-body text-[#8B9DB8] mt-8">No matches — try clearing a filter.</p>
        )}

        <IllustrativeNote className="mt-10" />
      </PageSection>
    </PageShell>
  );
}
