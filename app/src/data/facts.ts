import type { LayerId } from './layers';

// Educational, third-party-sourced facts. Every fact must carry a source and
// be attributable. Figures with wide estimate ranges are hedged in `detail`.
// Verify the live primary source before any public publication.

export type Fact = {
  id: string;
  metric: string;
  label: string;
  detail: string;
  source: string;
  sourceUrl: string;
  layerId?: LayerId;
};

export const facts: Fact[] = [
  {
    id: 'dc-electricity-2030',
    metric: '~945 TWh',
    label: 'Projected data-center electricity use by 2030',
    detail:
      'Roughly double the ~415 TWh used in 2024 (about 1.5% of global electricity, rising toward ~3%). Data-center demand is projected to grow ~15%/yr — more than four times the growth of total electricity demand.',
    source: 'IEA, Energy and AI (2025)',
    sourceUrl: 'https://www.iea.org/reports/energy-and-ai',
    layerId: 'energy',
  },
  {
    id: 'us-dc-share-2030',
    metric: '~9–17%',
    label: 'Possible US data-center share of electricity by 2030',
    detail:
      'Up from roughly 4% today. The wide range reflects low-to-high adoption scenarios.',
    source: 'EPRI, Powering Intelligence (2024/2026)',
    sourceUrl: 'https://powering-intelligence.epri.com/',
    layerId: 'energy',
  },
  {
    id: 'interconnection-queue',
    metric: '~2.3 TW',
    label: 'Capacity waiting in US grid interconnection queues',
    detail:
      'At end-2024, with a median wait of more than four years — a key reason power, not chips, is often described as the binding constraint.',
    source: 'Lawrence Berkeley National Lab (via RMI), 2025',
    sourceUrl: 'https://rmi.org/interconnection-reform-ai-data-centers-generator-queues/',
    layerId: 'energy',
  },
  {
    id: 'packaging-bottleneck',
    metric: 'CoWoS + HBM',
    label: 'The tightest links in the AI chip supply chain',
    detail:
      'Advanced packaging (e.g., TSMC CoWoS) and high-bandwidth memory — not wafer fabrication — have been the most-cited bottlenecks, reported sold out into 2026.',
    source: 'SemiAnalysis / Epoch AI, 2025',
    sourceUrl: 'https://epoch.ai/data-insights/ai-chip-supply-chain-constraints',
    layerId: 'compute',
  },
  {
    id: 'hyperscaler-capex',
    metric: '~$630B+',
    label: 'Estimated 2026 capex of the four largest US hyperscalers',
    detail:
      'Up from a record ~$388B in 2025 (60%+ year over year). Aggregate estimates vary by source and fiscal convention (roughly $630–690B).',
    source: 'CNBC / Reuters reporting, 2026',
    sourceUrl: 'https://www.cnbc.com/2026/02/06/google-microsoft-meta-amazon-ai-cash.html',
    layerId: 'data',
  },
  {
    id: 'cost-of-compute',
    metric: '~$5.2T',
    label: 'Estimated global capex for AI-ready compute by 2030',
    detail:
      'Within roughly $6.7T of total data-center capex by 2030 across scenarios. A multi-year, capital-intensive buildout.',
    source: 'McKinsey, “The cost of compute” (2025)',
    sourceUrl:
      'https://www.mckinsey.com/industries/technology-media-and-telecommunications/our-insights/the-cost-of-compute-a-7-trillion-dollar-race-to-scale-data-centers',
    layerId: 'data',
  },
  {
    id: 'enterprise-adoption',
    metric: '88%',
    label: 'Organizations reporting regular AI use in ≥1 function',
    detail:
      'Up from 78% a year earlier. Agentic AI remains early — only about 23% of organizations are scaling an agentic system.',
    source: 'McKinsey, The State of AI (2025)',
    sourceUrl:
      'https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai',
    layerId: 'applications',
  },
  {
    id: 'token-growth',
    metric: '~7×',
    label: 'Year-over-year growth in AI tokens processed (a proxy for inference)',
    detail:
      'Google reported processing roughly 3.2 quadrillion tokens per month — about seven times the prior year — illustrating how fast inference demand is scaling.',
    source: 'Google (Sundar Pichai, Google I/O), 2026',
    sourceUrl: 'https://blog.google/technology/ai/',
    layerId: 'models',
  },
  {
    id: 'genai-gdp',
    metric: '~7% (~$7T)',
    label: 'Potential lift to global GDP from generative AI over a decade',
    detail:
      'A widely-cited estimate of generative AI’s potential macroeconomic impact; an estimate, not a forecast of returns.',
    source: 'Goldman Sachs Research, 2023',
    sourceUrl:
      'https://www.goldmansachs.com/insights/articles/generative-ai-could-raise-global-gdp-by-7-percent',
    layerId: 'models',
  },
  {
    id: 'query-energy-10x',
    metric: '~10×',
    label: 'Electricity for an AI query vs. a traditional web search',
    detail:
      'A generative-AI query is widely estimated to use on the order of ten times the electricity of a conventional web search — a small per-query figure that becomes a major load at billions of queries a day.',
    source: 'Goldman Sachs Research, 2024',
    sourceUrl:
      'https://www.goldmansachs.com/insights/articles/AI-poised-to-drive-160-increase-in-power-demand',
    layerId: 'energy',
  },
  {
    id: 'nuclear-revival',
    metric: '~835 MW',
    label: 'Three Mile Island Unit 1 restart tied to an AI data-center power deal',
    detail:
      'Microsoft signed a 20-year power purchase agreement to support restarting the plant (targeted ~2028); Amazon is separately pursuing ~2 GW from Talen’s Susquehanna — examples of AI demand reviving nuclear.',
    source: 'Data Center Dynamics / IEEE Spectrum, 2024–25',
    sourceUrl: 'https://www.datacenterdynamics.com/en/news/three-mile-island-nuclear-power-plant-to-return-as-microsoft-signs-20-year-835mw-ai-data-center-ppa/',
    layerId: 'energy',
  },
];

export const factsByLayer = (id: LayerId) => facts.filter((f) => f.layerId === id);
