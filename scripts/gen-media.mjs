/**
 * Генерация SVG-плейсхолдеров для клиники Z (до/после, постеры, hero).
 * Запуск: node scripts/gen-media.mjs
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const out = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "media");
mkdirSync(out, { recursive: true });

function smileSvg({ teeth, teethLow, stains = false, w = 800, h = 600, bg1 = "#151921", bg2 = "#0F1115" }) {
  const stainEls = stains
    ? `
      <ellipse cx="300" cy="250" rx="55" ry="26" fill="#B9975B" opacity="0.35"/>
      <ellipse cx="470" cy="270" rx="70" ry="22" fill="#A98848" opacity="0.3"/>
      <ellipse cx="380" cy="300" rx="40" ry="16" fill="#B9975B" opacity="0.25"/>`
    : "";
  const shine = stains
    ? ""
    : `<ellipse cx="330" cy="230" rx="150" ry="34" fill="#FFFFFF" opacity="0.35" transform="rotate(-8 330 230)"/>`;
  const dividers = [170, 240, 310, 380, 450, 520, 590]
    .map((x) => `<line x1="${x}" y1="170" x2="${x}" y2="315" stroke="rgba(15,17,21,0.12)" stroke-width="3"/>`)
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">
  <defs>
    <radialGradient id="bg" cx="50%" cy="42%" r="75%">
      <stop offset="0%" stop-color="${bg1}"/>
      <stop offset="100%" stop-color="${bg2}"/>
    </radialGradient>
    <linearGradient id="teethGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${teeth}"/>
      <stop offset="100%" stop-color="${teethLow}"/>
    </linearGradient>
    <linearGradient id="lipGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#C25B67"/>
      <stop offset="100%" stop-color="#8E3F4E"/>
    </linearGradient>
    <clipPath id="mouth">
      <path d="M110 300 Q400 120 690 300 Q400 480 110 300 Z"/>
    </clipPath>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#bg)"/>
  <path d="M80 300 Q400 80 720 300 Q400 520 80 300 Z" fill="url(#lipGrad)"/>
  <path d="M110 300 Q400 120 690 300 Q400 480 110 300 Z" fill="#201014"/>
  <g clip-path="url(#mouth)">
    <rect x="100" y="112" width="600" height="62" fill="#D98C94"/>
    <path d="M100 168 H700 V300 Q400 352 100 300 Z" fill="url(#teethGrad)"/>
    ${dividers}
    ${stainEls}
    <path d="M150 428 Q400 468 650 428 V486 Q400 522 150 486 Z" fill="${teethLow}" opacity="0.92"/>
    ${shine}
  </g>
  <path d="M80 300 Q400 80 720 300" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="4"/>
</svg>`;
}

function posterSvg({ title, sub, glow }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 1280">
  <defs>
    <radialGradient id="g" cx="50%" cy="38%" r="80%">
      <stop offset="0%" stop-color="${glow}" stop-opacity="0.5"/>
      <stop offset="55%" stop-color="#151921"/>
      <stop offset="100%" stop-color="#0F1115"/>
    </radialGradient>
  </defs>
  <rect width="720" height="1280" fill="url(#g)"/>
  <text x="360" y="560" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="bold" font-size="300" fill="#D4AF37" opacity="0.9">Z</text>
  <circle cx="470" cy="540" r="26" fill="#D4AF37"/>
  <text x="360" y="760" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="bold" font-size="56" fill="#FAFAFA">${title}</text>
  <text x="360" y="830" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="34" fill="#94A3B8">${sub}</text>
  <rect x="60" y="1150" width="600" height="2" fill="#D4AF37" opacity="0.5"/>
  <text x="360" y="1210" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="#E2E8F0" opacity="0.7">clinic-z.ru</text>
</svg>`;
}

const files = {
  "before-1.svg": smileSvg({ teeth: "#E3CE9F", teethLow: "#D8C08A", stains: true }),
  "after-1.svg": smileSvg({ teeth: "#FFFFFF", teethLow: "#EAF2FA" }),
  "before-2.svg": smileSvg({ teeth: "#E8D7AE", teethLow: "#DCC79B", stains: true, bg1: "#1A1F29" }),
  "after-2.svg": smileSvg({ teeth: "#FDFEFF", teethLow: "#E6F1FB", bg1: "#1A1F29" }),
  "before-3.svg": smileSvg({ teeth: "#D9C08C", teethLow: "#CBB078", stains: true, bg1: "#131820" }),
  "after-3.svg": smileSvg({ teeth: "#FFFFFF", teethLow: "#E9F3FC", bg1: "#131820" }),
  "poster-1.svg": posterSvg({ title: "Z-White Pro", sub: "до −8 тонов за визит", glow: "#D4AF37" }),
  "poster-2.svg": posterSvg({ title: "LED-активация", sub: "холодный свет Z-Light", glow: "#00D2FF" }),
  "poster-3.svg": posterSvg({ title: "Результат", sub: "шкала Vita · гарантия 12 мес", glow: "#D4AF37" }),
  "hero-smile.svg": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1125">
  <defs>
    <radialGradient id="glow" cx="50%" cy="45%" r="70%">
      <stop offset="0%" stop-color="#D4AF37" stop-opacity="0.28"/>
      <stop offset="60%" stop-color="#151921"/>
      <stop offset="100%" stop-color="#0F1115"/>
    </radialGradient>
  </defs>
  <rect width="900" height="1125" fill="url(#glow)"/>
  <g transform="translate(50,262) scale(1)">
    ${smileSvg({ teeth: "#FFFFFF", teethLow: "#E8F2FC", w: 800, h: 600, bg1: "transparent", bg2: "transparent" })
      .replace(/<svg[^>]*>/, "")
      .replace("</svg>", "")
      .replace(/url\(#bg\)/, "none")}
  </g>
  <text x="450" y="1010" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="bold" font-size="44" fill="#D4AF37">Z · до −8 тонов</text>
</svg>`,
};

for (const [name, content] of Object.entries(files)) {
  writeFileSync(join(out, name), content);
  console.log("written", name);
}
