import type { LayerId } from './layers';

// ILLUSTRATIVE companies mapped to cake layers. Educational examples only.
// Deliberately NO sentiment, scores, ratings, price targets, or guidance —
// each entry only describes what the company does and why it illustrates its
// layer. Always render with the "illustrative" disclaimer. Each ticker appears
// once, under its primary layer.

export type IllustrativeCompany = {
  ticker: string;
  name: string;
  layerId: LayerId;
  category: string; // sub-grouping within the layer
  role: string; // neutral one-line role
  why: string; // educational note: why it illustrates this layer
  themeCodes: string[];
};

export const companies: IllustrativeCompany[] = [
  // ---------------- Layer 1 — Energy & Materials ----------------
  { ticker: 'CEG', name: 'Constellation Energy', layerId: 'energy', category: 'Power generation & utilities', role: 'Nuclear power generation', why: 'Operates a large nuclear fleet — the kind of around-the-clock, carbon-free power that AI data centers increasingly seek.', themeCodes: ['EI'] },
  { ticker: 'VST', name: 'Vistra', layerId: 'energy', category: 'Power generation & utilities', role: 'Competitive generation & storage', why: 'Runs a large generation fleet plus battery storage — capacity that rising electricity demand draws on.', themeCodes: ['EI'] },
  { ticker: 'NRG', name: 'NRG Energy', layerId: 'energy', category: 'Power generation & utilities', role: 'Generation & retail power', why: 'Generation and retail-electricity exposure as power markets tighten.', themeCodes: ['EI'] },
  { ticker: 'GEV', name: 'GE Vernova', layerId: 'energy', category: 'Grid & electrical equipment', role: 'Power generation & grid equipment', why: 'Makes gas turbines, transformers, and grid equipment — the hardware needed to add and deliver power.', themeCodes: ['EI', 'II'] },
  { ticker: 'ETN', name: 'Eaton', layerId: 'energy', category: 'Grid & electrical equipment', role: 'Electrical equipment & distribution', why: 'Supplies switchgear, breakers, and distribution equipment that move electricity safely inside facilities.', themeCodes: ['EI', 'II'] },
  { ticker: 'PWR', name: 'Quanta Services', layerId: 'energy', category: 'Grid & electrical equipment', role: 'Grid construction', why: 'Builds the transmission lines, substations, and electrical infrastructure that connect new load to the grid.', themeCodes: ['EI'] },
  { ticker: 'EMR', name: 'Emerson Electric', layerId: 'energy', category: 'Grid & electrical equipment', role: 'Automation & power management', why: 'Automation and power-switching technologies used across critical facilities.', themeCodes: ['II', 'EI'] },
  { ticker: 'VRT', name: 'Vertiv', layerId: 'energy', category: 'Power & cooling systems', role: 'Critical power & cooling', why: 'Provides UPS, power, and liquid-cooling systems built for high-density compute.', themeCodes: ['EI', 'II'] },
  { ticker: 'TT', name: 'Trane Technologies', layerId: 'energy', category: 'Power & cooling systems', role: 'Cooling & HVAC', why: 'Energy-efficient cooling systems — increasingly important as rack densities and heat rise.', themeCodes: ['EI'] },
  { ticker: 'CARR', name: 'Carrier Global', layerId: 'energy', category: 'Power & cooling systems', role: 'HVAC & building systems', why: 'Cooling, refrigeration, and building systems for critical facilities.', themeCodes: ['EI'] },
  { ticker: 'ECL', name: 'Ecolab', layerId: 'energy', category: 'Power & cooling systems', role: 'Water treatment', why: 'Water treatment and reuse — a genuine constraint for cooling at scale.', themeCodes: ['EI'] },
  { ticker: 'HON', name: 'Honeywell', layerId: 'energy', category: 'Power & cooling systems', role: 'Building automation & energy management', why: 'Controls and energy-management systems for large, power-hungry facilities.', themeCodes: ['II', 'EI'] },
  { ticker: 'EQT', name: 'EQT Corporation', layerId: 'energy', category: 'Natural gas & pipelines', role: 'Natural gas production', why: 'A large US natural-gas producer; gas remains a major source of dispatchable power.', themeCodes: ['EI'] },
  { ticker: 'RRC', name: 'Range Resources', layerId: 'energy', category: 'Natural gas & pipelines', role: 'Natural gas production', why: 'Appalachian natural-gas supply feeding power generation and exports.', themeCodes: ['EI'] },
  { ticker: 'LNG', name: 'Cheniere Energy', layerId: 'energy', category: 'Natural gas & pipelines', role: 'LNG export', why: 'Links US gas supply to global demand through LNG export terminals.', themeCodes: ['EI'] },
  { ticker: 'KMI', name: 'Kinder Morgan', layerId: 'energy', category: 'Natural gas & pipelines', role: 'Gas pipelines & storage', why: 'Midstream network connecting gas supply to power-generation demand.', themeCodes: ['EI'] },
  { ticker: 'WMB', name: 'Williams Companies', layerId: 'energy', category: 'Natural gas & pipelines', role: 'Gas pipelines & processing', why: 'Large-scale gas transmission and processing infrastructure.', themeCodes: ['EI'] },
  { ticker: 'TRGP', name: 'Targa Resources', layerId: 'energy', category: 'Natural gas & pipelines', role: 'Midstream & NGL logistics', why: 'Gathering, processing, and NGL logistics concentrated in the Permian.', themeCodes: ['EI'] },
  { ticker: 'FCX', name: 'Freeport-McMoRan', layerId: 'energy', category: 'Critical materials & equipment', role: 'Copper mining', why: 'Copper is essential to electrification — grids, data centers, and motors all need it.', themeCodes: ['EI', 'II'] },
  { ticker: 'SCCO', name: 'Southern Copper', layerId: 'energy', category: 'Critical materials & equipment', role: 'Copper mining', why: 'A major copper producer; supply constraints matter for the electrification buildout.', themeCodes: ['EI', 'II'] },
  { ticker: 'CAT', name: 'Caterpillar', layerId: 'energy', category: 'Critical materials & equipment', role: 'Construction & mining equipment', why: 'Heavy equipment and power systems used to build facilities and mine the inputs.', themeCodes: ['II'] },
  { ticker: 'HWM', name: 'Howmet Aerospace', layerId: 'energy', category: 'Critical materials & equipment', role: 'Engineered metals & turbine components', why: 'Engineers advanced alloys and precision components — including parts for the gas turbines that increasingly back AI power demand.', themeCodes: ['II', 'EI'] },
  { ticker: 'SBGSY', name: 'Schneider Electric', layerId: 'energy', category: 'Grid & electrical equipment', role: 'Electrical distribution & data-center power', why: 'A global leader in electrical distribution and data-center power management — switchgear, busways, and energy systems that move and meter power inside facilities.', themeCodes: ['EI', 'II'] },

  // ---------------- Layer 2 — Compute & Chips ----------------
  { ticker: 'NVDA', name: 'NVIDIA', layerId: 'compute', category: 'AI accelerators', role: 'AI accelerators & platform', why: 'Designs the GPUs and CUDA software widely used to train and run AI — central to compute demand.', themeCodes: ['II', 'TI'] },
  { ticker: 'AMD', name: 'AMD', layerId: 'compute', category: 'AI accelerators', role: 'Accelerators & server CPUs', why: 'Supplies data-center GPUs and server CPUs — a second source of AI compute.', themeCodes: ['II'] },
  { ticker: 'AVGO', name: 'Broadcom', layerId: 'compute', category: 'Custom silicon', role: 'Custom AI silicon & networking', why: 'Designs custom accelerators for hyperscalers and the networking chips that connect them.', themeCodes: ['II'] },
  { ticker: 'TSM', name: 'Taiwan Semiconductor', layerId: 'compute', category: 'Manufacturing', role: 'Advanced foundry', why: 'Manufactures the most advanced AI chips; its advanced-packaging capacity is a key bottleneck.', themeCodes: ['II'] },
  { ticker: 'ASML', name: 'ASML', layerId: 'compute', category: 'Semiconductor equipment', role: 'Lithography equipment', why: 'The sole supplier of EUV lithography machines required for leading-edge chips.', themeCodes: ['II'] },
  { ticker: 'AMAT', name: 'Applied Materials', layerId: 'compute', category: 'Semiconductor equipment', role: 'Semiconductor equipment', why: 'Broad fab-equipment exposure, including the tools behind advanced packaging.', themeCodes: ['II'] },
  { ticker: 'LRCX', name: 'Lam Research', layerId: 'compute', category: 'Semiconductor equipment', role: 'Etch & deposition equipment', why: 'Critical processing tools for leading-edge logic and memory, including HBM.', themeCodes: ['II'] },
  { ticker: 'MU', name: 'Micron', layerId: 'compute', category: 'Memory', role: 'High-bandwidth memory', why: 'Supplies the HBM memory AI accelerators depend on — a frequently-tight component.', themeCodes: ['II'] },
  { ticker: 'ANET', name: 'Arista Networks', layerId: 'compute', category: 'Cluster networking', role: 'Data-center switching', why: 'High-speed switching that ties thousands of accelerators into one coherent cluster.', themeCodes: ['II', 'TI'] },
  { ticker: 'CDNS', name: 'Cadence Design Systems', layerId: 'compute', category: 'Chip-design software (EDA)', role: 'Design-automation software & IP', why: 'Provides the design-automation software and reusable IP used to engineer advanced AI chips — a pick-and-shovel layer beneath the silicon itself.', themeCodes: ['TI', 'II'] },
  { ticker: 'SNPS', name: 'Synopsys', layerId: 'compute', category: 'Chip-design software (EDA)', role: 'Design-automation software & IP', why: 'Supplies the EDA tools and verification IP chipmakers rely on to design ever-more-complex processors.', themeCodes: ['TI', 'II'] },

  // ---------------- Layer 3 — Data Infrastructure ----------------
  { ticker: 'DLR', name: 'Digital Realty', layerId: 'data', category: 'Data centers', role: 'Data-center REIT', why: 'Owns and operates large-scale data centers leased to cloud and enterprise tenants.', themeCodes: ['II', 'TI'] },
  { ticker: 'EQIX', name: 'Equinix', layerId: 'data', category: 'Data centers', role: 'Interconnection & colocation', why: 'Colocation and interconnection hubs where networks and clouds meet.', themeCodes: ['TI', 'II'] },
  { ticker: 'DELL', name: 'Dell Technologies', layerId: 'data', category: 'Servers & systems', role: 'AI servers & systems', why: 'Builds the AI servers, storage, and systems deployed inside data centers.', themeCodes: ['II', 'TI'] },
  { ticker: 'SMCI', name: 'Super Micro Computer', layerId: 'data', category: 'Servers & systems', role: 'AI-optimized servers', why: 'Rack-scale, liquid-cooled AI server systems integrated quickly for new accelerators.', themeCodes: ['II'] },
  { ticker: 'HPE', name: 'Hewlett Packard Enterprise', layerId: 'data', category: 'Servers & systems', role: 'Enterprise & edge systems', why: 'Enterprise compute, hybrid-cloud, and edge systems for AI deployments.', themeCodes: ['II', 'TI'] },
  { ticker: 'APH', name: 'Amphenol', layerId: 'data', category: 'Connectivity', role: 'Connectors & interconnect', why: 'High-speed connectors and interconnect — the physical plumbing of data-center networks.', themeCodes: ['II'] },
  { ticker: 'GLW', name: 'Corning', layerId: 'data', category: 'Connectivity', role: 'Optical fiber', why: 'Optical fiber and specialty glass that connect and scale data-center networks.', themeCodes: ['II'] },

  // ---------------- Layer 4 — Models & Platforms ----------------
  { ticker: 'MSFT', name: 'Microsoft', layerId: 'models', category: 'Cloud & AI platforms', role: 'Cloud & AI platform', why: 'Azure cloud plus a major model partnership — a platform that turns infrastructure into AI services.', themeCodes: ['TI'] },
  { ticker: 'GOOGL', name: 'Alphabet', layerId: 'models', category: 'Cloud & AI platforms', role: 'Cloud, models & infrastructure', why: 'Builds its own models, chips, and cloud — vertically integrated across several layers.', themeCodes: ['TI'] },
  { ticker: 'AMZN', name: 'Amazon', layerId: 'models', category: 'Cloud & AI platforms', role: 'Cloud platform', why: 'AWS provides the cloud infrastructure and services many AI workloads run on.', themeCodes: ['TI', 'EC'] },
  { ticker: 'ORCL', name: 'Oracle', layerId: 'models', category: 'Cloud & AI platforms', role: 'Cloud infrastructure', why: 'Cloud infrastructure capacity contracted for large AI workloads.', themeCodes: ['TI'] },
  { ticker: 'META', name: 'Meta Platforms', layerId: 'models', category: 'Frontier model builders', role: 'Frontier models & AI infrastructure', why: 'Trains frontier open-weight models and is building out vast AI compute — a platform whose products are powered by, and pull on, every layer below.', themeCodes: ['TI', 'EC'] },

  // ---------------- Layer 5 — Applications & Agents ----------------
  { ticker: 'PLTR', name: 'Palantir', layerId: 'applications', category: 'Enterprise software', role: 'Enterprise AI software', why: 'Software for applying AI to enterprise and government data and workflows.', themeCodes: ['TI'] },
  { ticker: 'NOW', name: 'ServiceNow', layerId: 'applications', category: 'Enterprise software', role: 'Workflow automation', why: 'Enterprise workflow automation increasingly infused with AI agents.', themeCodes: ['TI'] },
  { ticker: 'CRM', name: 'Salesforce', layerId: 'applications', category: 'Enterprise software', role: 'Enterprise SaaS & agents', why: 'Customer-platform software extending into AI assistants and agents.', themeCodes: ['TI'] },
  { ticker: 'TSLA', name: 'Tesla', layerId: 'applications', category: 'Autonomy & robotics', role: 'Autonomous driving & robotics', why: 'Develops driver-assistance and robotics systems — an example of “physical AI,” where models leave the screen to perceive and act in the real world.', themeCodes: ['EC', 'II'] },
];

export const companiesByLayer = (id: LayerId): IllustrativeCompany[] =>
  companies.filter((c) => c.layerId === id);

export const companyCount = companies.length;

// Distinct sub-categories present within a layer (for grouped display).
export const categoriesForLayer = (id: LayerId): string[] =>
  Array.from(new Set(companiesByLayer(id).map((c) => c.category)));
