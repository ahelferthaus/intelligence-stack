import { useMemo, useState } from 'react';
import { Building2, Search } from 'lucide-react';
import {
  GlassCard,
  PageHero,
  PageSection,
  PageShell,
  Pill,
  SectionHeader,
} from '@/components/PagePrimitives';
import { allCompanies, companyCategories, type CompanyCategory } from '@/data/pwrx';

type CategoryFilter = 'All' | CompanyCategory;

export default function Companies() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [query, setQuery] = useState('');

  const visibleCompanies = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return allCompanies.filter((company) => {
      const matchesCategory =
        activeCategory === 'All' || company.category === activeCategory;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        [company.ticker, company.name, company.role, company.focus, company.category]
          .join(' ')
          .toLowerCase()
          .includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <PageShell>
      <PageHero
        eyebrow="Company universe"
        title="The companies building AI's physical foundation."
        subtitle="This universe spans semiconductors, networking, servers, electrical equipment, power generation, gas infrastructure, cooling, materials, and connectivity."
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <GlassCard className="p-5">
            <p className="font-mono text-[34px] font-bold text-[#00D4FF]">
              {allCompanies.length}
            </p>
            <p className="font-body text-[14px] font-semibold text-[#E8EDF5]">
              companies tracked
            </p>
          </GlassCard>
          <GlassCard className="p-5">
            <p className="font-mono text-[34px] font-bold text-[#00E5A0]">
              {companyCategories.length}
            </p>
            <p className="font-body text-[14px] font-semibold text-[#E8EDF5]">
              infrastructure categories
            </p>
          </GlassCard>
          <GlassCard className="p-5">
            <p className="font-mono text-[34px] font-bold text-[#F59E0B]">
              1
            </p>
            <p className="font-body text-[14px] font-semibold text-[#E8EDF5]">
              integrated AI supply chain
            </p>
          </GlassCard>
        </div>
      </PageHero>

      <PageSection>
        <SectionHeader
          eyebrow="Profiles"
          title="Search and filter the AI infrastructure universe"
          subtitle="The data below is sourced from the research file currently in the repo. Market values are reference figures, not live prices."
        />

        <div className="mt-8 flex flex-col gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#4A5E78]" size={18} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search ticker, company, role, or category"
              className="w-full rounded-lg border border-[rgba(0,212,255,0.12)] bg-[rgba(8,16,30,0.72)] py-3 pl-11 pr-4 font-body text-[#E8EDF5] outline-none transition-colors placeholder:text-[#4A5E78] focus:border-[#00D4FF]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {(['All', ...companyCategories] as CategoryFilter[]).map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em] transition-all ${
                  activeCategory === category
                    ? 'border-[#00D4FF] bg-[rgba(0,212,255,0.12)] text-[#00D4FF]'
                    : 'border-[rgba(0,212,255,0.08)] text-[#8B9DB8] hover:border-[rgba(0,212,255,0.28)] hover:text-[#E8EDF5]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {visibleCompanies.map((company) => (
            <GlassCard key={company.ticker} className="p-5 flex flex-col hover:-translate-y-1 transition-all duration-300">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Pill>{company.ticker}</Pill>
                  <h2 className="font-display text-heading-2 text-[#E8EDF5] mt-4">
                    {company.name}
                  </h2>
                </div>
                <Building2 className="text-[#00D4FF] flex-shrink-0" size={24} />
              </div>
              <p className="font-body text-[14px] font-semibold text-[#E8EDF5] mt-3">
                {company.role}
              </p>
              <p className="font-mono text-[13px] text-[#00D4FF] mt-2">
                {company.marketCap} market cap
              </p>
              <p className="font-body text-body-small text-[#8B9DB8] mt-3">
                {company.focus}
              </p>
              <ul className="mt-4 space-y-2 flex-1">
                {company.details.map((detail) => (
                  <li key={detail} className="flex gap-2 font-body text-body-small text-[#8B9DB8]">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#00D4FF] flex-shrink-0" />
                    {detail}
                  </li>
                ))}
              </ul>
              <p className="font-mono text-[11px] text-[#4A5E78] mt-5">
                {company.category}
              </p>
            </GlassCard>
          ))}
        </div>
      </PageSection>
    </PageShell>
  );
}
