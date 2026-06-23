import type { LayerId } from './layers';

// The 7 innovation themes — Westwood's working definition of thematic
// investing, used as the COMPANION lens to the 5-layer cake. These are
// cross-sector innovation categories (themes differ from GICS sectors).
// Company examples are illustrative only.

export type InnovationTheme = {
  code: string; // short code
  name: string;
  color: string;
  summary: string;
  examples: string[]; // illustrative companies/categories
  cakeLayers: LayerId[]; // which cake layers this theme primarily touches
};

export const themes: InnovationTheme[] = [
  {
    code: 'TI',
    name: 'Technology Innovation',
    color: '#22D3EE',
    summary:
      'Software, cloud, cybersecurity, internet platforms, data, and connectivity — the software side of the digital economy (distinct from semiconductors, which we treat as Industrial Innovation).',
    examples: ['Cloud & SaaS', 'Cybersecurity', 'Data platforms', 'Internet platforms'],
    cakeLayers: ['models', 'applications', 'data'],
  },
  {
    code: 'II',
    name: 'Industrial Innovation',
    color: '#00E5A0',
    summary:
      'Semiconductors, robotics, automation, electric vehicles, advanced materials, and networking hardware — where the AI build-out and re-industrialization narrative primarily lives.',
    examples: ['Semiconductors', 'Robotics & automation', 'EV & autonomy', 'Networking hardware'],
    cakeLayers: ['compute', 'data', 'energy'],
  },
  {
    code: 'EI',
    name: 'Energy & Infrastructure Innovation',
    color: '#FF8A4C',
    summary:
      'Power generation, the grid, smart infrastructure, water, batteries, and the physical systems that energy-intensive computing depends on.',
    examples: ['Power generation', 'Grid & transmission', 'Storage & batteries', 'Water & cooling'],
    cakeLayers: ['energy'],
  },
  {
    code: 'HI',
    name: 'Health Innovation',
    color: '#34D399',
    summary:
      'Biotech, genomics, medical devices, and digital health — including how AI is changing drug discovery and diagnostics.',
    examples: ['Biotech & genomics', 'Medical devices', 'Digital health', 'AI drug discovery'],
    cakeLayers: ['applications'],
  },
  {
    code: 'EC',
    name: 'Evolving Consumer',
    color: '#F472B6',
    summary:
      'E-commerce, streaming, gaming, travel technology, and the shifting ways consumers spend, work, and live.',
    examples: ['E-commerce', 'Streaming & gaming', 'Travel tech', 'Online services'],
    cakeLayers: ['applications'],
  },
  {
    code: 'FI',
    name: 'Financial Innovation',
    color: '#FBBF24',
    summary:
      'Payments, fintech, digital assets, and blockchain — the modernization of how value moves and is stored.',
    examples: ['Payments', 'Fintech', 'Digital assets', 'Blockchain infrastructure'],
    cakeLayers: ['applications'],
  },
  {
    code: 'SP',
    name: 'Space',
    color: '#818CF8',
    summary:
      'Launch, satellites, communications, and ground systems — an emerging frontier with a growing set of public pure-plays.',
    examples: ['Launch', 'Satellites & comms', 'Ground systems', 'Earth observation'],
    cakeLayers: ['data', 'compute'],
  },
];

export const getTheme = (code: string): InnovationTheme | undefined =>
  themes.find((t) => t.code === code);
