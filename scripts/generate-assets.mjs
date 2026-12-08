import fs from "node:fs";
import path from "node:path";

const rootDir = path.resolve("c:/Users/Lenovo/Downloads/New Project/orion-digital");
const servicesImgDir = path.join(rootDir, "assets/images/services");
const portfolioImgDir = path.join(rootDir, "assets/images/portfolio");

fs.mkdirSync(servicesImgDir, { recursive: true });
fs.mkdirSync(portfolioImgDir, { recursive: true });

const escXml = (s) => String(s).replace(/&/g, "&amp;");

const liquidGlassDefs = `
  <defs>
    <radialGradient id="obsidianBg" cx="50%" cy="35%" r="75%">
      <stop offset="0%" stop-color="#1D1D1D"/>
      <stop offset="55%" stop-color="#0B0B0B"/>
      <stop offset="100%" stop-color="#030303"/>
    </radialGradient>
    <linearGradient id="glassBody" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.28"/>
      <stop offset="35%" stop-color="#D4D4D4" stop-opacity="0.08"/>
      <stop offset="70%" stop-color="#404040" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.22"/>
    </linearGradient>
    <linearGradient id="glassRim" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.85"/>
      <stop offset="45%" stop-color="#FFFFFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.65"/>
    </linearGradient>
    <radialGradient id="liquidOrb" cx="30%" cy="25%" r="72%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="22%" stop-color="#E5E5E5" stop-opacity="0.45"/>
      <stop offset="58%" stop-color="#525252" stop-opacity="0.18"/>
      <stop offset="85%" stop-color="#171717" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.45"/>
    </radialGradient>
    <radialGradient id="causticGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.32"/>
      <stop offset="60%" stop-color="#A3A3A3" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>
    <filter id="softBlur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="18"/>
    </filter>
  </defs>
`;

function renderLiquidMotif(motif) {
  switch (motif) {
    case "grid":
      return `
        <ellipse cx="400" cy="245" rx="180" ry="120" fill="url(#causticGlow)" filter="url(#softBlur)"/>
        <rect x="255" y="130" width="130" height="130" rx="28" fill="url(#glassBody)" stroke="url(#glassRim)" stroke-width="1.5"/>
        <rect x="335" y="185" width="145" height="145" rx="34" fill="url(#glassBody)" stroke="url(#glassRim)" stroke-width="1.5"/>
        <circle cx="470" cy="185" r="54" fill="url(#liquidOrb)" stroke="url(#glassRim)" stroke-width="1.2"/>
      `;
    case "target":
      return `
        <circle cx="400" cy="235" r="145" fill="url(#causticGlow)" filter="url(#softBlur)"/>
        <circle cx="400" cy="235" r="118" fill="url(#glassBody)" stroke="url(#glassRim)" stroke-width="1.5"/>
        <circle cx="400" cy="235" r="78" fill="url(#glassBody)" stroke="url(#glassRim)" stroke-width="1.5"/>
        <circle cx="400" cy="235" r="40" fill="url(#liquidOrb)" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="1.2"/>
      `;
    case "bauhaus":
      return `
        <ellipse cx="400" cy="235" rx="170" ry="110" fill="url(#causticGlow)" filter="url(#softBlur)"/>
        <circle cx="345" cy="230" r="82" fill="url(#liquidOrb)" stroke="url(#glassRim)" stroke-width="1.5"/>
        <rect x="385" y="140" width="145" height="180" rx="36" fill="url(#glassBody)" stroke="url(#glassRim)" stroke-width="1.5"/>
      `;
    case "timeline":
      return `
        <ellipse cx="400" cy="235" rx="185" ry="95" fill="url(#causticGlow)" filter="url(#softBlur)"/>
        <rect x="220" y="145" width="360" height="175" rx="32" fill="url(#glassBody)" stroke="url(#glassRim)" stroke-width="1.5"/>
        <rect x="250" y="178" width="150" height="44" rx="22" fill="url(#liquidOrb)" stroke="url(#glassRim)" stroke-width="1.2"/>
        <rect x="315" y="238" width="230" height="44" rx="22" fill="url(#glassBody)" stroke="url(#glassRim)" stroke-width="1.2"/>
      `;
    case "frame":
      return `
        <ellipse cx="400" cy="235" rx="175" ry="105" fill="url(#causticGlow)" filter="url(#softBlur)"/>
        <rect x="235" y="135" width="330" height="195" rx="36" fill="url(#glassBody)" stroke="url(#glassRim)" stroke-width="1.5"/>
        <circle cx="400" cy="232" r="56" fill="url(#liquidOrb)" stroke="url(#glassRim)" stroke-width="1.5"/>
        <polygon points="390,214 390,250 422,232" fill="#FFFFFF" opacity="0.9"/>
      `;
    case "bars":
      return `
        <ellipse cx="400" cy="255" rx="175" ry="100" fill="url(#causticGlow)" filter="url(#softBlur)"/>
        <rect x="255" y="235" width="54" height="105" rx="27" fill="url(#glassBody)" stroke="url(#glassRim)" stroke-width="1.4"/>
        <rect x="330" y="195" width="54" height="145" rx="27" fill="url(#glassBody)" stroke="url(#glassRim)" stroke-width="1.4"/>
        <rect x="405" y="155" width="54" height="185" rx="27" fill="url(#glassBody)" stroke="url(#glassRim)" stroke-width="1.4"/>
        <rect x="480" y="115" width="54" height="225" rx="27" fill="url(#liquidOrb)" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="1.5"/>
      `;
    case "lines":
      return `
        <ellipse cx="400" cy="235" rx="175" ry="105" fill="url(#causticGlow)" filter="url(#softBlur)"/>
        <rect x="235" y="130" width="330" height="210" rx="32" fill="url(#glassBody)" stroke="url(#glassRim)" stroke-width="1.5"/>
        <rect x="275" y="172" width="190" height="22" rx="11" fill="url(#liquidOrb)"/>
        <rect x="275" y="214" width="250" height="16" rx="8" fill="#FFFFFF" opacity="0.22"/>
        <rect x="275" y="246" width="205" height="16" rx="8" fill="#FFFFFF" opacity="0.16"/>
        <circle cx="495" cy="285" r="34" fill="url(#liquidOrb)" stroke="url(#glassRim)" stroke-width="1.2"/>
      `;
    case "pin":
      return `
        <ellipse cx="400" cy="240" rx="150" ry="110" fill="url(#causticGlow)" filter="url(#softBlur)"/>
        <ellipse cx="400" cy="325" rx="115" ry="28" fill="url(#glassBody)" stroke="url(#glassRim)" stroke-width="1.2"/>
        <path d="M400 120 C342 120 305 162 305 215 C305 272 400 330 400 330 C400 330 495 272 495 215 C495 162 458 120 400 120 Z" fill="url(#glassBody)" stroke="url(#glassRim)" stroke-width="1.5"/>
        <circle cx="400" cy="212" r="36" fill="url(#liquidOrb)" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="1.2"/>
      `;
    case "funnel":
      return `
        <ellipse cx="400" cy="235" rx="165" ry="110" fill="url(#causticGlow)" filter="url(#softBlur)"/>
        <path d="M245 145 Q400 115 555 145 L452 255 Q400 272 348 255 Z" fill="url(#glassBody)" stroke="url(#glassRim)" stroke-width="1.5"/>
        <rect x="364" y="250" width="72" height="86" rx="28" fill="url(#liquidOrb)" stroke="url(#glassRim)" stroke-width="1.4"/>
      `;
    case "rings":
      return `
        <ellipse cx="400" cy="235" rx="175" ry="105" fill="url(#causticGlow)" filter="url(#softBlur)"/>
        <circle cx="350" cy="232" r="90" fill="url(#glassBody)" stroke="url(#glassRim)" stroke-width="1.5"/>
        <circle cx="450" cy="232" r="90" fill="url(#glassBody)" stroke="url(#glassRim)" stroke-width="1.5"/>
        <circle cx="400" cy="232" r="42" fill="url(#liquidOrb)" stroke="#FFFFFF" stroke-opacity="0.75" stroke-width="1.2"/>
      `;
    case "browser":
      return `
        <ellipse cx="400" cy="235" rx="185" ry="105" fill="url(#causticGlow)" filter="url(#softBlur)"/>
        <rect x="215" y="130" width="370" height="215" rx="28" fill="url(#glassBody)" stroke="url(#glassRim)" stroke-width="1.5"/>
        <rect x="245" y="170" width="150" height="145" rx="22" fill="url(#liquidOrb)" stroke="url(#glassRim)" stroke-width="1.2"/>
        <rect x="415" y="170" width="140" height="65" rx="18" fill="url(#glassBody)" stroke="url(#glassRim)" stroke-width="1.2"/>
        <rect x="415" y="250" width="140" height="65" rx="18" fill="url(#glassBody)" stroke="url(#glassRim)" stroke-width="1.2"/>
      `;
    case "monogram":
      return `
        <ellipse cx="400" cy="235" rx="165" ry="110" fill="url(#causticGlow)" filter="url(#softBlur)"/>
        <rect x="295" y="130" width="210" height="210" rx="54" fill="url(#glassBody)" stroke="url(#glassRim)" stroke-width="1.5" transform="rotate(14 400 235)"/>
        <circle cx="400" cy="235" r="64" fill="url(#liquidOrb)" stroke="#FFFFFF" stroke-opacity="0.75" stroke-width="1.5"/>
      `;
    case "matrix":
      return `
        <ellipse cx="400" cy="235" rx="175" ry="105" fill="url(#causticGlow)" filter="url(#softBlur)"/>
        <path d="M250 285 Q340 160 410 225 T550 145" fill="none" stroke="url(#glassRim)" stroke-width="16" stroke-linecap="round"/>
        <circle cx="250" cy="285" r="24" fill="url(#glassBody)" stroke="url(#glassRim)"/>
        <circle cx="410" cy="225" r="32" fill="url(#glassBody)" stroke="url(#glassRim)"/>
        <circle cx="550" cy="145" r="36" fill="url(#liquidOrb)" stroke="#FFFFFF" stroke-opacity="0.8"/>
      `;
    case "poster":
      return `
        <ellipse cx="400" cy="235" rx="160" ry="110" fill="url(#causticGlow)" filter="url(#softBlur)"/>
        <rect x="290" y="115" width="220" height="245" rx="30" fill="url(#glassBody)" stroke="url(#glassRim)" stroke-width="1.5"/>
        <circle cx="400" cy="195" r="54" fill="url(#liquidOrb)" stroke="url(#glassRim)" stroke-width="1.4"/>
        <rect x="330" y="275" width="140" height="18" rx="9" fill="#FFFFFF" opacity="0.3"/>
        <rect x="350" y="305" width="100" height="12" rx="6" fill="#FFFFFF" opacity="0.18"/>
      `;
    case "nodes":
    default:
      return `
        <ellipse cx="400" cy="235" rx="175" ry="110" fill="url(#causticGlow)" filter="url(#softBlur)"/>
        <path d="M270 235 Q400 130 530 235 Q400 340 270 235 Z" fill="url(#glassBody)" stroke="url(#glassRim)" stroke-width="1.5"/>
        <circle cx="270" cy="235" r="32" fill="url(#liquidOrb)" stroke="url(#glassRim)"/>
        <circle cx="400" cy="175" r="40" fill="url(#liquidOrb)" stroke="#FFFFFF" stroke-opacity="0.75"/>
        <circle cx="530" cy="235" r="32" fill="url(#liquidOrb)" stroke="url(#glassRim)"/>
      `;
  }
}

const serviceVisuals = [
  { slug: "social-media-management", code: "01", label: "SOCIAL MANAGEMENT", motif: "grid" },
  { slug: "social-media-optimization", code: "02", label: "PROFILE OPTIMIZATION", motif: "target" },
  { slug: "graphic-design", code: "03", label: "GRAPHIC DESIGN", motif: "bauhaus" },
  { slug: "reels-short-video-editing", code: "04", label: "SHORT-FORM VIDEO", motif: "timeline" },
  { slug: "youtube-thumbnail-design", code: "05", label: "THUMBNAIL DESIGN", motif: "frame" },
  { slug: "seo-optimization", code: "06", label: "TECHNICAL SEO", motif: "bars" },
  { slug: "content-writing", code: "07", label: "EDITORIAL COPY", motif: "lines" },
  { slug: "google-business-profile-optimization", code: "08", label: "LOCAL VISIBILITY", motif: "pin" },
  { slug: "google-ads-management", code: "09", label: "SEARCH CAMPAIGNS", motif: "funnel" },
  { slug: "meta-ads-management", code: "10", label: "META CAMPAIGNS", motif: "rings" },
  { slug: "website-design-development", code: "11", label: "WEB ARCHITECTURE", motif: "browser" },
  { slug: "logo-brand-identity", code: "12", label: "BRAND IDENTITY", motif: "monogram" },
  { slug: "social-media-marketing-strategy", code: "13", label: "GROWTH STRATEGY", motif: "matrix" },
  { slug: "poster-banner-design", code: "14", label: "POSTER & BANNER", motif: "poster" },
  { slug: "content-marketing", code: "15", label: "CONTENT ENGINE", motif: "nodes" },
];

for (const item of serviceVisuals) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
  ${liquidGlassDefs}
  <rect width="800" height="500" fill="url(#obsidianBg)"/>
  ${renderLiquidMotif(item.motif)}
  <text x="40" y="52" fill="#8C8C8C" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" letter-spacing="3">ORION.DIGITAL / ${escXml(item.code)}</text>
  <text x="40" y="460" fill="#FFFFFF" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="600" letter-spacing="2.5">${escXml(item.label)}</text>
</svg>
`;
  fs.writeFileSync(path.join(servicesImgDir, `${item.slug}.svg`), svg, "utf8");
}

const portfolioVisuals = [
  { slug: "datawithdeepankar", title: "DATAWITHDEEPANKAR", sub: "DATA ENGINEERING · 2.5M+ REACH", motif: "bars" },
  { slug: "workingment", title: "WORKINGMENT", sub: "ACADEMIC SUPPORT · 2M+ REACH", motif: "grid" },
  { slug: "beetle-dynamics", title: "BEETLE DYNAMICS", sub: "GRAPHIC DESIGN & CREATIVES", motif: "bauhaus" },
  { slug: "boontoon", title: "BOONTOON", sub: "GRAPHIC DESIGN & VISUALS", motif: "poster" },
  { slug: "the-tutorment", title: "THE TUTORMENT", sub: "CAREER ADVISORY & MARKETING", motif: "lines" },
  { slug: "shotsbysaqlain", title: "SHOTSBYSAQLAIN", sub: "PHOTOGRAPHY & STORYTELLING", motif: "frame" },
];

for (const item of portfolioVisuals) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 600" width="960" height="600">
  ${liquidGlassDefs}
  <rect width="960" height="600" fill="url(#obsidianBg)"/>
  <g transform="translate(80, 30)">
    ${renderLiquidMotif(item.motif)}
  </g>
  <text x="56" y="72" fill="#8C8C8C" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" letter-spacing="3">CASE STUDY</text>
  <text x="56" y="516" fill="#FFFFFF" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="700" letter-spacing="2">${escXml(item.title)}</text>
  <text x="56" y="548" fill="#8C8C8C" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" letter-spacing="2">${escXml(item.sub)}</text>
</svg>
`;
  fs.writeFileSync(path.join(portfolioImgDir, `${item.slug}.svg`), svg, "utf8");
}

console.log("Generated 15 liquid-glass service SVGs and 6 portfolio SVGs.");
