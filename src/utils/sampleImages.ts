export interface SampleImage {
  id: string;
  name: string;
  role: string;
  url: string;
}

// Highly optimized high-res SVG builder avatars encoded with Goa pastel palette
function createBuilderSvg(name: string, role: string, bgGradient: [string, string], emoji: string, accentColor: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bgGradient[0]}" />
        <stop offset="100%" stop-color="${bgGradient[1]}" />
      </linearGradient>
      <radialGradient id="glow" cx="50%" cy="35%" r="55%">
        <stop offset="0%" stop-color="rgba(167, 243, 208, 0.45)" />
        <stop offset="100%" stop-color="rgba(254, 215, 170, 0.15)" />
      </radialGradient>
      <linearGradient id="avatarGlow" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${accentColor}" />
        <stop offset="100%" stop-color="#059669" />
      </linearGradient>
    </defs>
    <rect width="1200" height="1200" fill="url(#g)" />
    <rect width="1200" height="1200" fill="url(#glow)" />
    <!-- Grid overlay -->
    <g opacity="0.08" stroke="#064E3B" stroke-width="2">
      <line x1="0" y1="200" x2="1200" y2="200" />
      <line x1="0" y1="400" x2="1200" y2="400" />
      <line x1="0" y1="600" x2="1200" y2="600" />
      <line x1="0" y1="800" x2="1200" y2="800" />
      <line x1="0" y1="1000" x2="1200" y2="1000" />
      <line x1="200" y1="0" x2="200" y2="1200" />
      <line x1="400" y1="0" x2="400" y2="1200" />
      <line x1="600" y1="0" x2="600" y2="1200" />
      <line x1="800" y1="0" x2="800" y2="1200" />
      <line x1="1000" y1="0" x2="1000" y2="1200" />
    </g>
    <!-- Avatar backdrop circle in pastel -->
    <circle cx="600" cy="480" r="260" fill="#FFFFFF" stroke="url(#avatarGlow)" stroke-width="8" />
    <circle cx="600" cy="480" r="230" fill="rgba(209, 250, 229, 0.4)" stroke="rgba(5, 150, 105, 0.2)" stroke-width="2" />
    <text x="600" y="550" font-size="190" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif">${emoji}</text>
    <text x="600" y="840" font-size="64" font-weight="900" fill="#064E3B" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" letter-spacing="4">${name.toUpperCase()}</text>
    <rect x="360" y="890" width="480" height="64" rx="32" fill="#FFFFFF" stroke="${accentColor}" stroke-width="2" />
    <text x="600" y="934" font-size="26" font-weight="700" fill="#064E3B" text-anchor="middle" font-family="'JetBrains Mono', 'Fira Code', monospace" letter-spacing="4">&gt; ${role} &lt;</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export const SAMPLE_IMAGES: SampleImage[] = [
  {
    id: 'sample-1',
    name: 'Aarav (AI Dev)',
    role: 'AI ENGINEER',
    url: createBuilderSvg('Aarav Sharma', 'AI ENGINEER', ['#F0FDF4', '#E0F2FE'], '🤖🌴', '#059669'),
  },
  {
    id: 'sample-2',
    name: 'Priya (Founder)',
    role: 'FOUNDER',
    url: createBuilderSvg('Priya Patel', 'FOUNDER & CEO', ['#FFF7ED', '#FDF2F8'], '🚀✨', '#F97316'),
  },
  {
    id: 'sample-3',
    name: 'Devon (Hacker)',
    role: 'HACKER',
    url: createBuilderSvg('Devon Vance', 'FULLSTACK HACKER', ['#ECFDF5', '#FEF3C7'], '💻🌊', '#0D9488'),
  },
  {
    id: 'sample-avatar',
    name: 'Goa Builder',
    role: 'BUILDER',
    url: createBuilderSvg('Goa Builder', 'HACKER HOUSE GOA', ['#FFFBEB', '#D1FAE5'], '🌴⚡️', '#10B981'),
  },
];
