// The 5-layer "cake" — the AI value chain that is the spine of the site.
// Presented as Westwood's own educational framing. Bottom (energy) -> top
// (applications): the idea is that each layer rests on the one beneath it,
// and AI ultimately turns electrons (energy) into intelligence (applications).

export type LayerId = 'energy' | 'compute' | 'data' | 'models' | 'applications';

export type CakeLayer = {
  id: LayerId;
  index: number; // 1 = foundational (bottom) ... 5 = top
  name: string; // short display name
  fullName: string; // fuller descriptive name
  color: string; // accent color (energy = warm; applications = cool)
  glow: string; // rgba glow used by the cake visualization
  tagline: string;
  thesis: string; // educational paragraph, Westwood voice, no performance claims
  subThemes: string[];
  constraint: { label: string; detail: string }; // the layer's key bottleneck (educational)
  exampleTickers: string[]; // illustrative only — see companies.ts
  themeCodes: string[]; // related innovation themes (see themes.ts)
};

// Stored bottom -> top (energy first). Use `layersTopDown` for stacked visuals.
export const cakeLayers: CakeLayer[] = [
  {
    id: 'energy',
    index: 1,
    name: 'Energy & Materials',
    fullName: 'Energy, Power & Materials',
    color: '#FF8A4C',
    glow: 'rgba(255, 138, 76, 0.55)',
    tagline: 'The physical foundation — electrons before intelligence.',
    thesis:
      'AI begins as industry. Before a single model runs, there must be electricity, generation capacity, a grid to move power, cooling to reject heat, land to build on, and raw materials like copper and steel. The economics of artificial intelligence start with atoms — the foundation on which everything above is built. This is also where the “Why PWRX” idea sits: power is the base of the stack.',
    subThemes: [
      'Power generation — natural gas, nuclear, renewables, storage',
      'Grid & transmission — transformers, switchgear, substations',
      'Cooling & water — liquid cooling, chillers, water treatment',
      'Critical materials — copper, silver, rare earths, steel',
      'Construction & industrials — equipment, EPC, automation',
    ],
    constraint: {
      label: 'Power is the binding constraint',
      detail:
        'Power availability, long interconnection queues, and multi-year lead times for transformers and turbines increasingly gate how fast AI capacity can be built.',
    },
    exampleTickers: ['GEV', 'ETN', 'VRT', 'CEG', 'VST', 'EQT', 'FCX', 'SCCO'],
    themeCodes: ['EI', 'II'],
  },
  {
    id: 'compute',
    index: 2,
    name: 'Compute & Chips',
    fullName: 'Chips, Compute & Networking',
    color: '#00E5A0',
    glow: 'rgba(0, 229, 160, 0.5)',
    tagline: 'Where electricity becomes computation.',
    thesis:
      'Energy flows into silicon to create compute. This layer is the accelerators, custom chips, memory, and high-speed links that turn power into the floating-point operations that train and run models. It is also the most visible bottleneck in the buildout — the place where supply has struggled to keep pace with demand.',
    subThemes: [
      'AI accelerators — GPUs and data-center compute',
      'Custom silicon — hyperscaler ASICs and accelerators',
      'High-bandwidth memory (HBM) and advanced packaging',
      'Networking & optical interconnect inside clusters',
      'Semiconductor equipment and foundry capacity',
    ],
    constraint: {
      label: 'Packaging and memory, not just chips',
      detail:
        'Advanced packaging and high-bandwidth memory have been tighter than logic chips themselves — a reminder that the constraint moves along the chain over time.',
    },
    exampleTickers: ['NVDA', 'AVGO', 'TSM', 'AMD', 'MU', 'ASML', 'AMAT', 'ANET'],
    themeCodes: ['II', 'TI'],
  },
  {
    id: 'data',
    index: 3,
    name: 'Data Infrastructure',
    fullName: 'Data Centers & Infrastructure',
    color: '#A855F7',
    glow: 'rgba(168, 85, 247, 0.5)',
    tagline: 'The buildings, systems, and fabric that house intelligence.',
    thesis:
      'Chips have to live somewhere. This layer is the physical and logical infrastructure — hyperscale data centers, servers and systems, storage, and the networking fabric that knits thousands of accelerators into one machine. As workloads shift from training to always-on inference, the constraints move to data movement, capacity, and how quickly facilities can be energized.',
    subThemes: [
      'Hyperscale data centers and colocation',
      'Servers, racks, and integrated systems',
      'Storage and data management',
      'Networking fabric and interconnect',
      'Construction, siting, and power interconnection',
    ],
    constraint: {
      label: 'Build speed and interconnection',
      detail:
        'How fast facilities can be built and connected to power — not demand — increasingly sets the pace.',
    },
    exampleTickers: ['DLR', 'EQIX', 'DELL', 'SMCI', 'HPE', 'APH', 'GLW'],
    themeCodes: ['II', 'TI'],
  },
  {
    id: 'models',
    index: 4,
    name: 'Models & Platforms',
    fullName: 'Models & AI Platforms',
    color: '#6366F1',
    glow: 'rgba(99, 102, 241, 0.5)',
    tagline: 'Where compute becomes capability.',
    thesis:
      'On top of the infrastructure sit the models and the platforms that serve them. This is where raw compute becomes usable intelligence — foundation models, inference platforms, and the cloud services that deliver “tokens” to applications. This layer creates the demand signal that pulls every physical layer below it into a larger buildout.',
    subThemes: [
      'Foundation models (language, vision, multimodal)',
      'Inference and serving platforms',
      'Cloud AI platforms and developer tooling',
      'Training infrastructure and orchestration',
    ],
    constraint: {
      label: 'Inference and token demand',
      detail:
        'As usage shifts from occasional queries to always-on agents, token consumption — and the compute behind it — scales rapidly.',
    },
    exampleTickers: ['MSFT', 'GOOGL', 'AMZN', 'ORCL', 'NVDA'],
    themeCodes: ['TI', 'II'],
  },
  {
    id: 'applications',
    index: 5,
    name: 'Applications & Agents',
    fullName: 'Applications & Workflows',
    color: '#22D3EE',
    glow: 'rgba(34, 211, 238, 0.5)',
    tagline: 'Where intelligence meets the real world.',
    thesis:
      'At the top of the cake, intelligence becomes tangible: agents, copilots, enterprise automation, and AI-native software. This is the layer most people see and use. It is also the most selective from an investment-education standpoint — value tends to accrue to those who own workflows, data, and distribution rather than to easily-replicated features.',
    subThemes: [
      'AI agents and agentic workflows',
      'Copilots and assistants',
      'Enterprise automation and AI-native software',
      'Consumer AI experiences',
    ],
    constraint: {
      label: 'Adoption, ROI, and differentiation',
      detail:
        'The open question at this layer is which applications turn AI capability into durable advantage rather than a commoditized feature.',
    },
    exampleTickers: ['MSFT', 'PLTR', 'NOW', 'CRM'],
    themeCodes: ['TI', 'EC'],
  },
];

export const layersTopDown = [...cakeLayers].slice().reverse();
export const getLayer = (id: LayerId): CakeLayer =>
  cakeLayers.find((l) => l.id === id) as CakeLayer;
