export type CompanyCategory =
  | 'Semiconductors / Compute'
  | 'Networking'
  | 'Servers / Hardware'
  | 'Power / Electrical'
  | 'Power Generation / Utilities'
  | 'Natural Gas / Pipelines'
  | 'Cooling / HVAC'
  | 'Materials / Mining'
  | 'Connectivity / Components';

export type CompanyProfile = {
  ticker: string;
  name: string;
  category: CompanyCategory;
  marketCap: string;
  role: string;
  focus: string;
  details: string[];
};

export const stackLayers = [
  {
    name: 'Applications',
    color: '#00D4FF',
    companies: 'MSFT, GOOGL, META',
    theme: 'Software demand creation',
    description:
      'AI apps, copilots, and agents create the user demand that pulls every physical layer below it into a larger buildout cycle.',
  },
  {
    name: 'Models',
    color: '#6366F1',
    companies: 'OpenAI, Anthropic, Gemini',
    theme: 'Foundation model scaling',
    description:
      'Larger models and more inference workloads require dense compute clusters, networking fabric, storage, and power.',
  },
  {
    name: 'Compute',
    color: '#00E5A0',
    companies: 'NVDA, AMD, AVGO, TSM',
    theme: 'GPUs, ASICs, CPUs',
    description:
      'Accelerators, custom AI silicon, advanced packaging, and foundry capacity remain the most visible bottlenecks.',
  },
  {
    name: 'Networking',
    color: '#FBBF24',
    companies: 'ANET, AVGO, MRVL, GLW',
    theme: 'Cluster interconnect',
    description:
      'High-speed switches, optical links, NICs, and fiber connect thousands of accelerators into one coherent training or inference system.',
  },
  {
    name: 'Data Centers',
    color: '#A855F7',
    companies: 'DLR, EQIX, SMCI, DELL',
    theme: 'Physical facilities',
    description:
      'Land, buildings, racks, servers, controls, fire safety, and security become strategic infrastructure rather than generic real estate.',
  },
  {
    name: 'Cooling',
    color: '#38BDF8',
    companies: 'VRT, TT, CARR, ECL',
    theme: 'Thermal limits',
    description:
      'Liquid cooling, HVAC, water treatment, and heat rejection are required as rack densities move beyond traditional air-cooling envelopes.',
  },
  {
    name: 'Power Distribution',
    color: '#F59E0B',
    companies: 'ETN, VRT, EMR, PWR',
    theme: 'Electric delivery',
    description:
      'UPS systems, switchgear, transformers, busway, substations, and grid construction move electricity reliably to sensitive equipment.',
  },
  {
    name: 'Power Generation',
    color: '#FF6B35',
    companies: 'CEG, VST, GEV, NRG',
    theme: 'New supply',
    description:
      'Utilities and generators provide the gas, nuclear, renewable, and battery resources required for 24/7 data center loads.',
  },
  {
    name: 'Fuel / Raw Materials',
    color: '#F472B6',
    companies: 'EQT, KMI, FCX, SCCO, CAT',
    theme: 'Base inputs',
    description:
      'Natural gas, pipelines, copper, steel, construction equipment, and critical materials sit underneath the entire infrastructure chain.',
  },
];

export const companiesByCategory: Record<CompanyCategory, CompanyProfile[]> = {
  'Semiconductors / Compute': [
    {
      ticker: 'NVDA',
      name: 'NVIDIA',
      category: 'Semiconductors / Compute',
      marketCap: '~$3.4T',
      role: 'Dominant AI GPU provider',
      focus: 'H100, H200, B100/B200, Rubin, DGX, NVLink, CUDA',
      details: ['CUDA ecosystem creates software lock-in', 'Data center revenue is the center of the growth story', 'Blackwell ramp and Rubin roadmap extend visibility'],
    },
    {
      ticker: 'AMD',
      name: 'AMD',
      category: 'Semiconductors / Compute',
      marketCap: '~$220B',
      role: '#2 GPU provider and server CPU competitor',
      focus: 'MI300X, MI350, EPYC, ROCm',
      details: ['Competes on price/performance', 'Open software stack is a strategic differentiator', 'Strong server CPU position supports platform sales'],
    },
    {
      ticker: 'AVGO',
      name: 'Broadcom',
      category: 'Semiconductors / Compute',
      marketCap: '~$1.1T',
      role: 'Custom AI silicon and networking',
      focus: 'Hyperscaler ASICs, Tomahawk, Jericho networking',
      details: ['Custom chips for hyperscalers', 'AI networking exposure', 'Benefits from scale-out cluster architecture'],
    },
    {
      ticker: 'TSM',
      name: 'Taiwan Semiconductor',
      category: 'Semiconductors / Compute',
      marketCap: '~$900B',
      role: 'Advanced foundry capacity',
      focus: '3nm, 2nm, CoWoS advanced packaging',
      details: ['Manufactures most advanced AI chips', 'CoWoS remains a key packaging bottleneck', 'CapEx supports multi-year AI demand'],
    },
    {
      ticker: 'ASML',
      name: 'ASML',
      category: 'Semiconductors / Compute',
      marketCap: '~$320B',
      role: 'EUV lithography monopoly',
      focus: 'EUV and High-NA EUV tools',
      details: ['Only supplier of EUV lithography machines', 'Tool backlogs extend semiconductor cycle visibility', 'Required for leading-edge process nodes'],
    },
    {
      ticker: 'AMAT',
      name: 'Applied Materials',
      category: 'Semiconductors / Compute',
      marketCap: '~$170B',
      role: 'Semiconductor equipment',
      focus: 'Deposition, etch, inspection, advanced packaging',
      details: ['Broad exposure to fab spending', 'Supports gate-all-around transitions', 'Benefits from advanced packaging investments'],
    },
    {
      ticker: 'LRCX',
      name: 'Lam Research',
      category: 'Semiconductors / Compute',
      marketCap: '~$95B',
      role: 'Etch and deposition equipment',
      focus: '3D NAND, advanced logic processing',
      details: ['Critical tool categories for leading-edge chips', 'Memory and logic exposure', 'Benefits from HBM and AI server demand'],
    },
    {
      ticker: 'MU',
      name: 'Micron',
      category: 'Semiconductors / Compute',
      marketCap: '~$140B',
      role: 'AI memory supplier',
      focus: 'HBM3E and DDR5',
      details: ['HBM supply tightness supports pricing', 'AI servers require more high-bandwidth memory', 'Memory content per accelerator platform rises'],
    },
  ],
  Networking: [
    {
      ticker: 'ANET',
      name: 'Arista Networks',
      category: 'Networking',
      marketCap: '~$120B',
      role: 'Data center switching leader',
      focus: '400G/800G switches, EOS, AI cluster networking',
      details: ['Deep hyperscaler relationships', 'Leaf-spine architecture exposure', 'AI clusters require high-speed east-west traffic'],
    },
  ],
  'Servers / Hardware': [
    {
      ticker: 'SMCI',
      name: 'Super Micro Computer',
      category: 'Servers / Hardware',
      marketCap: '~$35B',
      role: 'AI-optimized server vendor',
      focus: 'Liquid-cooled racks and rapid server integration',
      details: ['Fast time-to-market for accelerator platforms', 'Rack-scale AI server exposure', 'Liquid cooling integration'],
    },
    {
      ticker: 'DELL',
      name: 'Dell Technologies',
      category: 'Servers / Hardware',
      marketCap: '~$100B',
      role: 'Enterprise AI infrastructure',
      focus: 'PowerEdge AI servers, storage, services',
      details: ['Enterprise channel reach', 'AI server backlog potential', 'Storage and services attach opportunity'],
    },
    {
      ticker: 'HPE',
      name: 'Hewlett Packard Enterprise',
      category: 'Servers / Hardware',
      marketCap: '~$25B',
      role: 'Enterprise servers and edge computing',
      focus: 'HPE servers, GreenLake cloud, edge infrastructure',
      details: ['Enterprise compute exposure', 'Hybrid cloud positioning', 'Edge AI and private AI deployments'],
    },
  ],
  'Power / Electrical': [
    {
      ticker: 'VRT',
      name: 'Vertiv',
      category: 'Power / Electrical',
      marketCap: '~$45B',
      role: 'Critical power and thermal management',
      focus: 'UPS, switchgear, liquid cooling, thermal systems',
      details: ['Direct data center exposure', 'Power and cooling product portfolio', 'Rising rack density supports demand'],
    },
    {
      ticker: 'ETN',
      name: 'Eaton',
      category: 'Power / Electrical',
      marketCap: '~$140B',
      role: 'Electrical equipment and power distribution',
      focus: 'Circuit breakers, busway, UPS, eMobility',
      details: ['Data center electrical infrastructure', 'Grid modernization exposure', 'Power quality and protection products'],
    },
    {
      ticker: 'PWR',
      name: 'Quanta Services',
      category: 'Power / Electrical',
      marketCap: '~$40B',
      role: 'Grid construction contractor',
      focus: 'Transmission, substations, renewables, data center electrical',
      details: ['Builds the grid upgrades AI requires', 'Transmission backlog exposure', 'Specialty contracting scale'],
    },
    {
      ticker: 'GEV',
      name: 'GE Vernova',
      category: 'Power / Electrical',
      marketCap: '~$55B',
      role: 'Power generation and grid solutions',
      focus: 'Gas turbines, grid equipment, wind',
      details: ['HA-class gas turbines for near-term power', 'Grid equipment demand', 'Large-scale generation portfolio'],
    },
    {
      ticker: 'EMR',
      name: 'Emerson Electric',
      category: 'Power / Electrical',
      marketCap: '~$65B',
      role: 'Automation and power management',
      focus: 'ASCO switching, process automation, climate technologies',
      details: ['Controls and automation exposure', 'Power switching for critical loads', 'Industrial infrastructure spending'],
    },
    {
      ticker: 'HON',
      name: 'Honeywell',
      category: 'Power / Electrical',
      marketCap: '~$140B',
      role: 'Building automation and energy management',
      focus: 'Controls, efficiency, automation, quantum computing',
      details: ['Building management systems', 'Energy optimization products', 'Automation across critical facilities'],
    },
  ],
  'Power Generation / Utilities': [
    {
      ticker: 'CEG',
      name: 'Constellation Energy',
      category: 'Power Generation / Utilities',
      marketCap: '~$80B',
      role: 'Largest US nuclear fleet operator',
      focus: 'Nuclear generation and long-term power contracts',
      details: ['24/7 carbon-free power profile', 'Tech power purchase agreements', 'Nuclear restart and uprate potential'],
    },
    {
      ticker: 'VST',
      name: 'Vistra',
      category: 'Power Generation / Utilities',
      marketCap: '~$45B',
      role: 'Competitive generation and storage',
      focus: 'Gas, nuclear, batteries, retail power',
      details: ['Large competitive generation fleet', 'Battery storage exposure', 'Data center power demand optionality'],
    },
    {
      ticker: 'NRG',
      name: 'NRG Energy',
      category: 'Power Generation / Utilities',
      marketCap: '~$20B',
      role: 'Generation and retail power',
      focus: 'Gas peakers, retail electricity, customer load growth',
      details: ['Expanding gas peaker capacity', 'Retail customer base', 'Benefits from tight power markets'],
    },
  ],
  'Natural Gas / Pipelines': [
    {
      ticker: 'EQT',
      name: 'EQT Corporation',
      category: 'Natural Gas / Pipelines',
      marketCap: '~$16B',
      role: 'Largest US natural gas producer',
      focus: 'Marcellus and Utica shale',
      details: ['Gas-fired power demand linkage', 'LNG export demand support', 'Low-cost Appalachian resource base'],
    },
    {
      ticker: 'RRC',
      name: 'Range Resources',
      category: 'Natural Gas / Pipelines',
      marketCap: '~$10B',
      role: 'Appalachian natural gas producer',
      focus: 'Natural gas and NGLs',
      details: ['Appalachian basin exposure', 'Power demand tailwind', 'Natural gas supply optionality'],
    },
    {
      ticker: 'LNG',
      name: 'Cheniere Energy',
      category: 'Natural Gas / Pipelines',
      marketCap: '~$40B',
      role: 'US LNG export leader',
      focus: 'Sabine Pass and Corpus Christi LNG terminals',
      details: ['Global LNG demand linkage', 'Long-term contracted cash flows', 'US gas export infrastructure'],
    },
    {
      ticker: 'KMI',
      name: 'Kinder Morgan',
      category: 'Natural Gas / Pipelines',
      marketCap: '~$55B',
      role: 'Large-scale midstream infrastructure',
      focus: 'Natural gas pipelines and storage',
      details: ['Connects gas supply to power demand', 'Large North American network', 'Midstream toll-road characteristics'],
    },
    {
      ticker: 'WMB',
      name: 'Williams Companies',
      category: 'Natural Gas / Pipelines',
      marketCap: '~$55B',
      role: 'Gas pipelines and processing',
      focus: 'Transportation, gathering, processing, storage',
      details: ['Natural gas infrastructure exposure', 'Demand from power and LNG', 'Large-scale transmission assets'],
    },
    {
      ticker: 'TRGP',
      name: 'Targa Resources',
      category: 'Natural Gas / Pipelines',
      marketCap: '~$40B',
      role: 'Midstream and NGL logistics',
      focus: 'Permian infrastructure and NGL systems',
      details: ['Permian gas and NGL logistics', 'Export-linked infrastructure', 'Energy infrastructure scale'],
    },
  ],
  'Cooling / HVAC': [
    {
      ticker: 'TT',
      name: 'Trane Technologies',
      category: 'Cooling / HVAC',
      marketCap: '~$85B',
      role: 'Commercial HVAC and data center cooling',
      focus: 'Energy-efficient chillers and climate systems',
      details: ['Cooling efficiency matters at scale', 'Commercial HVAC leadership', 'Data center thermal demand tailwind'],
    },
    {
      ticker: 'CARR',
      name: 'Carrier Global',
      category: 'Cooling / HVAC',
      marketCap: '~$55B',
      role: 'HVAC and building systems',
      focus: 'Cooling, refrigeration, fire, security',
      details: ['Critical facility systems', 'Cooling and building controls', 'Global HVAC installed base'],
    },
    {
      ticker: 'ECL',
      name: 'Ecolab',
      category: 'Cooling / HVAC',
      marketCap: '~$65B',
      role: 'Water treatment and sustainability',
      focus: 'Cooling water treatment, reuse, hygiene',
      details: ['Water usage is a constraint for data centers', 'Treatment and reuse expertise', 'Operational efficiency exposure'],
    },
  ],
  'Materials / Mining': [
    {
      ticker: 'FCX',
      name: 'Freeport-McMoRan',
      category: 'Materials / Mining',
      marketCap: '~$65B',
      role: 'Public copper producer',
      focus: 'Grasberg, Morenci, copper for electrification',
      details: ['Copper is critical for grid and data centers', 'Large-scale copper assets', 'Electrification demand exposure'],
    },
    {
      ticker: 'SCCO',
      name: 'Southern Copper',
      category: 'Materials / Mining',
      marketCap: '~$80B',
      role: 'Major copper producer',
      focus: 'Peru and Mexico copper operations',
      details: ['Large copper reserve base', 'AI and grid electrification demand', 'Mining supply constraints matter'],
    },
    {
      ticker: 'CAT',
      name: 'Caterpillar',
      category: 'Materials / Mining',
      marketCap: '~$180B',
      role: 'Construction and mining equipment',
      focus: 'Heavy equipment, engines, generator sets',
      details: ['Data center construction equipment', 'Mining equipment for material supply', 'Power systems exposure'],
    },
  ],
  'Connectivity / Components': [
    {
      ticker: 'APH',
      name: 'Amphenol',
      category: 'Connectivity / Components',
      marketCap: '~$55B',
      role: 'Connectors and interconnects',
      focus: 'Electrical connectors, fiber optics, high-speed interconnect',
      details: ['Data center connectivity demand', 'High-speed interconnect content', 'Broad industrial and electronics exposure'],
    },
    {
      ticker: 'GLW',
      name: 'Corning',
      category: 'Connectivity / Components',
      marketCap: '~$42B',
      role: 'Optical fiber and specialty glass',
      focus: 'SMF-28 fiber and data center connectivity',
      details: ['Fiber connects data center networks', 'Optical infrastructure exposure', 'Connectivity demand grows with AI clusters'],
    },
  ],
};

export const companyCategories = Object.keys(companiesByCategory) as CompanyCategory[];
export const allCompanies = companyCategories.flatMap((category) => companiesByCategory[category]);

export const keyStats = [
  { value: '$1.5-2.5T', label: 'AI infrastructure investment', sub: 'Estimated global spend through 2030', color: '#00D4FF' },
  { value: '8-12%', label: 'US electricity consumption', sub: 'Potential data center share by 2030', color: '#FF6B35' },
  { value: '50 GW', label: 'New power generation', sub: 'Potential US need for AI and data centers by 2030', color: '#F59E0B' },
  { value: '$300-600B', label: 'Transmission investment', sub: 'Estimated need through 2035', color: '#00E5A0' },
];

export const energyStats = [
  { value: '100-500+ MW', label: 'Large AI training cluster', sub: 'Power for a single large cluster', color: '#FF6B35' },
  { value: '70-150 MW', label: '100,000 GPU cluster', sub: 'Compute load before cooling and facility overhead', color: '#F59E0B' },
  { value: '1.5-2x', label: 'Facility load multiplier', sub: 'Cooling, networking, and overhead above compute load', color: '#38BDF8' },
  { value: '2,000+ GW', label: 'Interconnection queue', sub: 'Backlog across US grid projects', color: '#F472B6' },
];

export const dataCenterStats = [
  { value: '$200B', label: 'Hyperscaler CapEx 2024', sub: 'Google, Microsoft, Meta, Amazon', color: '#A855F7' },
  { value: '$250-300B', label: 'Hyperscaler CapEx 2025E', sub: 'Estimated next-step buildout', color: '#00D4FF' },
  { value: '$50B+', label: 'US construction market', sub: 'Annual market by 2026', color: '#F59E0B' },
  { value: '10-100x', label: 'Power intensity jump', sub: 'AI data centers vs. traditional facilities', color: '#FF6B35' },
];

export const dataCenterMarkets = [
  { name: 'Northern Virginia', note: 'Largest data center market globally', constraint: 'Power availability and transmission congestion' },
  { name: 'Phoenix', note: 'Rapid hyperscale expansion', constraint: 'Water, heat, and power planning' },
  { name: 'Dallas', note: 'Major US hub with energy access', constraint: 'Grid capacity and land competition' },
  { name: 'Columbus', note: 'Emerging Midwest growth market', constraint: 'Utility coordination and construction pace' },
  { name: 'Atlanta', note: 'Strong regional growth', constraint: 'Urban power delivery and permitting' },
  { name: 'Reno / Tahoe', note: 'Cooling and land advantages', constraint: 'Transmission and regional infrastructure' },
  { name: 'Frankfurt / Amsterdam / Singapore / Sydney', note: 'International markets facing restrictions', constraint: 'Power, land, and policy limits' },
];

export const timelineEvents = [
  { years: '2010-2015', title: 'Cloud Computing Buildout', detail: 'AWS, Azure, and GCP turn data centers into the modern compute utility.', image: '/timeline-2010.png' },
  { years: '2015-2018', title: 'ML Accelerators', detail: 'TPU v1, V100, and specialized accelerators prove that AI needs purpose-built compute.', image: '/chip-abstract.png' },
  { years: '2019-2020', title: 'Large-Scale AI Training', detail: 'GPT-3 and TPU v4 show that model quality scales with compute, data, and infrastructure.', image: '/timeline-2020.png' },
  { years: '2022-2023', title: 'Generative AI Explosion', detail: 'ChatGPT, LLaMA, and GPT-4 ignite the AI infrastructure scramble.', image: '/data-center-interior.png' },
  { years: '2024-2025', title: 'Infrastructure Scramble', detail: 'Blackwell, MI300X, custom silicon, and data center megaprojects accelerate.', image: '/construction-aerial.png' },
  { years: '2025-2026', title: 'Inference Scaling', detail: 'Agentic AI moves from training scarcity to always-on inference demand.', image: '/fiber-optic.png' },
  { years: '2027-2030', title: 'Physical AI', detail: 'Robotics, factories, and autonomous systems expand AI demand into the industrial economy.', image: '/timeline-2030.png' },
];

export const investmentTheses = [
  {
    title: 'Every AI dollar creates downstream demand',
    detail: '$1 of AI spend can pull additional investment into networking, servers, power, cooling, fuel, construction, and materials.',
  },
  {
    title: 'Power is the binding constraint',
    detail: 'Data center growth is limited by available electricity, interconnection timelines, and the speed of generation and transmission upgrades.',
  },
  {
    title: 'Semiconductor equipment has multi-year visibility',
    detail: 'Advanced process nodes, EUV, CoWoS, HBM, and new fab capacity require years of specialized tool spending.',
  },
  {
    title: 'Second-order effects are massive',
    detail: 'Copper, steel, construction services, water treatment, gas infrastructure, and grid hardware all become part of the AI value chain.',
  },
  {
    title: 'This is a decade-long supercycle',
    detail: 'Models, inference, agentic workflows, and physical AI all increase the installed base of compute and supporting infrastructure.',
  },
];

export const themes = [
  {
    name: 'Power & Generation',
    color: '#FF6B35',
    stat: '50 GW needed',
    description: 'New generation capacity for AI data centers through 2030, spanning natural gas, nuclear, renewables, and storage.',
    companies: ['CEG', 'VST', 'GEV', 'NRG', 'EQT'],
  },
  {
    name: 'Semiconductors',
    color: '#00E5A0',
    stat: '$300-400B TAM',
    description: 'GPUs, custom AI silicon, advanced packaging, EUV tools, HBM, and foundry capacity.',
    companies: ['NVDA', 'AMD', 'AVGO', 'TSM', 'ASML', 'AMAT'],
  },
  {
    name: 'Grid Infrastructure',
    color: '#F59E0B',
    stat: '$300-600B',
    description: 'Transformers, switchgear, transmission lines, substations, and grid construction needed to unlock load growth.',
    companies: ['ETN', 'PWR', 'VRT', 'EMR', 'GEV'],
  },
  {
    name: 'Data Centers',
    color: '#A855F7',
    stat: '$50B+ annually',
    description: 'Hyperscale campuses, AI server halls, land, physical security, racks, and site-level power strategy.',
    companies: ['DLR', 'EQIX', 'SMCI', 'DELL', 'HPE'],
  },
  {
    name: 'Cooling & HVAC',
    color: '#38BDF8',
    stat: 'Liquid cooling boom',
    description: 'Liquid cooling, chillers, air handling, water treatment, and thermal controls as rack density rises.',
    companies: ['VRT', 'TT', 'CARR', 'ECL'],
  },
  {
    name: 'Materials & Mining',
    color: '#F472B6',
    stat: 'Copper supercycle',
    description: 'Copper, steel, equipment, and critical inputs for data centers, grid expansion, mining, and electrification.',
    companies: ['FCX', 'SCCO', 'CAT', 'APH', 'GLW'],
  },
];

export const pwrxAllocation = [
  { label: 'Semiconductors', value: 28, color: '#00E5A0' },
  { label: 'Power & Electrical', value: 23, color: '#FF6B35' },
  { label: 'Hardware / Servers', value: 17, color: '#FBBF24' },
  { label: 'Energy / Utilities', value: 17, color: '#F59E0B' },
  { label: 'Materials / Industrials', value: 10, color: '#F472B6' },
  { label: 'Networking', value: 5, color: '#38BDF8' },
];

export const pwrxCharacteristics = [
  'Diversified exposure to companies enabling AI physical infrastructure',
  'Designed to reduce single-stock concentration risk',
  'Quarterly rebalance concept',
  'Semiconductors, power, electrical, hardware, energy, materials, and networking',
  'Focused on the physical layer of AI rather than only software applications',
];
