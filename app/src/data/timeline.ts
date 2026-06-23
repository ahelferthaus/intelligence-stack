// Educational history of the AI-infrastructure buildout (2010–2030).
export type TimelineEvent = {
  years: string;
  title: string;
  detail: string;
  image: string;
};

export const timelineEvents: TimelineEvent[] = [
  { years: '2010-2015', title: 'Cloud Computing Buildout', detail: 'AWS, Azure, and GCP turn data centers into the modern compute utility.', image: '/timeline-2010.png' },
  { years: '2015-2018', title: 'ML Accelerators', detail: 'TPU v1, V100, and specialized accelerators prove that AI needs purpose-built compute.', image: '/chip-abstract.png' },
  { years: '2019-2020', title: 'Large-Scale AI Training', detail: 'GPT-3 and TPU v4 show that model quality scales with compute, data, and infrastructure.', image: '/timeline-2020.png' },
  { years: '2022-2023', title: 'Generative AI Goes Mainstream', detail: 'ChatGPT, LLaMA, and GPT-4 ignite the AI infrastructure scramble.', image: '/data-center-interior.png' },
  { years: '2024-2025', title: 'Infrastructure Scramble', detail: 'Blackwell, MI300X, custom silicon, and data-center megaprojects accelerate.', image: '/construction-aerial.png' },
  { years: '2025-2026', title: 'Inference Scaling', detail: 'Agentic AI shifts the constraint from training scarcity to always-on inference demand.', image: '/fiber-optic.png' },
  { years: '2027-2030', title: 'Physical AI', detail: 'Robotics, factories, and autonomous systems extend AI demand into the industrial economy.', image: '/timeline-2030.png' },
];
