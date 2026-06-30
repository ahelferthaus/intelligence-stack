import { Link } from 'react-router-dom';

const cards = [
  { to: '/the-cake', title: 'The Cake', desc: 'The five layers of the AI value chain, from the power plant to the prompt.', color: '#22D3EE' },
  { to: '/ai-transformation', title: 'AI Transformation', desc: 'Why AI has become a physical story — and how the constraint keeps moving down the stack.', color: '#6366F1' },
  { to: '/thematic-framework', title: 'Thematic Framework', desc: 'What thematic investing is, our seven innovation themes, and the risks to weigh.', color: '#FF8A4C' },
  { to: '/thematic-case', title: 'Why Thematic', desc: 'Why an index reflects the past — and how a thematic allocation aims at the future state of the market.', color: '#FF8A4C' },
  { to: '/companies', title: 'Companies', desc: 'Illustrative examples across every layer and theme — educational, not recommendations.', color: '#00E5A0' },
  { to: '/methodology', title: 'Methodology', desc: 'How we define a theme and map a company to a layer — and what this framework is not.', color: '#A855F7' },
  { to: '/energy-foundation', title: 'The energy foundation', desc: 'Power sits at the base of the cake — why the energy foundation may matter most.', color: '#FF8A4C' },
];

export default function ExploreSection() {
  return (
    <section className="relative w-full px-6 py-24">
      <div className="section-divider mb-20" />
      <div className="max-w-[1120px] mx-auto">
        <div className="max-w-[760px]">
          <p className="font-mono text-overline uppercase text-[#00D4FF] mb-4">Explore</p>
          <h2 className="font-display text-[30px] md:text-display-1 font-bold text-[#E8EDF5]">
            Two lenses on innovation
          </h2>
          <p className="font-body text-body-large text-[#8B9DB8] mt-4">
            The five-layer cake shows how the AI transformation is built. Our seven innovation
            themes show how we define thematic investing more broadly. Start anywhere.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {cards.map((c) => (
            <Link
              key={c.to}
              to={c.to}
              className="group glass-card p-6 transition-transform duration-200 hover:-translate-y-1"
              style={{ borderColor: `${c.color}24` }}
            >
              <div className="h-1 w-10 rounded-full mb-4" style={{ backgroundColor: c.color }} />
              <h3 className="font-display text-[20px] font-bold text-[#E8EDF5]">{c.title}</h3>
              <p className="font-body text-[14px] text-[#8B9DB8] mt-2 leading-relaxed">{c.desc}</p>
              <span className="inline-block mt-4 font-mono text-[12px]" style={{ color: c.color }}>
                Explore &rarr;
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
