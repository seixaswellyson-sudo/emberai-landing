// Generates EmberAI's local SVG artwork from the invoice data in the source.
// No external images, no invented customers or metrics.
import { mkdirSync, writeFileSync } from "node:fs";

const OUT = "public/art";
mkdirSync(OUT, { recursive: true });

const C = {
  paper: "#f7f4ee",
  card: "#fdfbf7",
  raised: "#efe9df",
  ink: "#1f1b16",
  ink2: "#5e554a",
  muted: "#7b7266",
  ember: "#c2410c",
  emberDeep: "#a83708",
  emberSoft: "#f3e2d8",
  rule: "rgba(31,27,22,.12)",
};
const serif = "Georgia,'Times New Roman',serif";
const sans = "'Helvetica Neue',Helvetica,Arial,sans-serif";
const mono = "'Courier New',Courier,monospace";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

const flame = (x, y, size, color = C.ember, stroke = size * 0.055) => `
  <g transform="translate(${x} ${y}) scale(${size / 24})" fill="none" stroke="${color}" stroke-width="${stroke / (size / 24)}" stroke-linecap="round" stroke-linejoin="round">
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>
  </g>`;

const check = (x, y, size, color = C.ember, width = 3) => `
  <g transform="translate(${x} ${y}) scale(${size / 24})" fill="none" stroke="${color}" stroke-width="${width / (size / 24)}" stroke-linecap="round" stroke-linejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </g>`;

function shell(w, h, body, { field = C.card, pad = 0 } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img">
  <rect width="${w}" height="${h}" fill="${field}"/>
  <rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" fill="none" stroke="${C.rule}"/>
  <g transform="translate(${pad} ${pad})">${body}</g>
</svg>`;
}

function top(id = "INV-0142", w = 900) {
  return `
  <g font-family="${sans}" fill="${C.muted}">
    <text x="48" y="46" font-size="15" letter-spacing=".04em">${esc(id)}</text>
    <text x="${w - 48}" y="46" text-anchor="end" font-size="13">emberai.app/invoices/${esc(id)}</text>
    <line x1="48" y1="64" x2="${w - 48}" y2="64" stroke="${C.rule}"/>
  </g>`;
}

const art = {};

// 1 — invoice summary
art["invoice-summary"] = shell(900, 600, `
  ${top()}
  <g font-family="${sans}">
    <text x="48" y="132" font-size="14" fill="${C.ember}" letter-spacing=".02em">INVOICE</text>
    <text x="48" y="196" font-family="${serif}" font-size="58" fill="${C.ink}">Costa Design Studio</text>
    <text x="48" y="236" font-size="17" fill="${C.ink2}">Brand identity, icon set and print handoff</text>
    <text x="48" y="392" font-family="${mono}" font-size="72" fill="${C.ink}" letter-spacing="-2">$2,480.00</text>
    <text x="48" y="432" font-size="16" fill="${C.muted}">Due Dec 15</text>
    <rect x="690" y="330" width="162" height="162" rx="81" fill="${C.ember}"/>
    ${flame(735, 375, 72, C.paper, 5)}
    <text x="771" y="474" text-anchor="middle" font-family="${sans}" font-size="14" fill="${C.paper}">Paid</text>
  </g>
  <g font-family="${mono}" font-size="16" fill="${C.ink2}">
    <text x="48" y="530">INV-0142</text><text x="852" y="530" text-anchor="end">Dec 1 — Dec 10</text>
  </g>`);

// 2 — line items
art["invoice-lines"] = shell(900, 600, `
  ${top()}
  <text x="48" y="126" font-family="${serif}" font-size="38" fill="${C.ink}">What the studio billed</text>
  <g font-family="${sans}" font-size="19" fill="${C.ink}">
    <text x="48" y="212">Brand identity, phase 2</text>
    <text x="852" y="212" text-anchor="end" font-family="${mono}">$1,800.00</text>
    <line x1="48" y1="238" x2="852" y2="238" stroke="${C.rule}"/>
    <text x="48" y="292">Icon set, 24 glyphs</text>
    <text x="852" y="292" text-anchor="end" font-family="${mono}">$560.00</text>
    <line x1="48" y1="318" x2="852" y2="318" stroke="${C.rule}"/>
    <text x="48" y="372">Print handoff files</text>
    <text x="852" y="372" text-anchor="end" font-family="${mono}">$120.00</text>
    <line x1="48" y1="398" x2="852" y2="398" stroke="${C.rule}"/>
    <text x="48" y="466" font-size="16" fill="${C.muted}">Total due</text>
    <text x="852" y="470" text-anchor="end" font-family="${mono}" font-size="34">$2,480.00</text>
  </g>
  <rect x="48" y="516" width="804" height="1" fill="${C.rule}"/>`);

// 3 — reminder
art["invoice-reminder"] = shell(900, 600, `
  ${top()}
  <g font-family="${sans}">
    <text x="48" y="128" font-size="14" fill="${C.ember}">DEC 8</text>
    <text x="48" y="204" font-family="${serif}" font-size="64" fill="${C.ink}">Reminder sent</text>
    <text x="48" y="248" font-size="18" fill="${C.ink2}">7 days before due date</text>
    <line x1="48" y1="330" x2="852" y2="330" stroke="${C.rule}"/>
    <circle cx="72" cy="392" r="9" fill="${C.ember}"/>
    <text x="102" y="399" font-size="17" fill="${C.ink}">Sent to billing@costastudio.com</text>
    <text x="852" y="399" text-anchor="end" font-family="${mono}" font-size="15" fill="${C.muted}">Dec 1</text>
    <circle cx="72" cy="452" r="9" fill="${C.ember}"/>
    <text x="102" y="459" font-size="17" fill="${C.ink}">Reminder sent, 7 days before due date</text>
    <text x="852" y="459" text-anchor="end" font-family="${mono}" font-size="15" fill="${C.muted}">Dec 8</text>
    <circle cx="72" cy="512" r="9" fill="${C.raised}" stroke="${C.rule}"/>
    <text x="102" y="519" font-size="17" fill="${C.muted}">Awaiting payment</text>
    <text x="852" y="519" text-anchor="end" font-family="${mono}" font-size="15" fill="${C.muted}">Due Dec 15</text>
  </g>`);

// 4 — paid
art["invoice-paid"] = shell(900, 600, `
  ${top()}
  <g font-family="${sans}">
    <circle cx="450" cy="270" r="96" fill="${C.ember}"/>
    ${flame(402, 222, 96, C.paper, 6)}
    <text x="450" y="430" text-anchor="middle" font-family="${serif}" font-size="58" fill="${C.ink}">Paid in full</text>
    <text x="450" y="470" text-anchor="middle" font-size="18" fill="${C.ink2}">marked paid automatically</text>
    <text x="450" y="524" text-anchor="middle" font-family="${mono}" font-size="16" fill="${C.ember}">Dec 10</text>
  </g>`);

// 5 — sent
art["invoice-sent"] = shell(900, 600, `
  ${top()}
  <g font-family="${sans}">
    <text x="48" y="132" font-size="14" fill="${C.ember}">DEC 1</text>
    <text x="48" y="210" font-family="${serif}" font-size="58" fill="${C.ink}">Sent to billing</text>
    <text x="48" y="292" font-family="${mono}" font-size="26" fill="${C.ink}">billing@costastudio.com</text>
    <line x1="48" y1="330" x2="852" y2="330" stroke="${C.rule}"/>
    <text x="48" y="380" font-size="17" fill="${C.ink2}">Costa Design Studio</text>
    <text x="852" y="380" text-anchor="end" font-family="${mono}" font-size="15" fill="${C.muted}">INV-0142</text>
    <text x="48" y="440" font-size="17" fill="${C.ink2}">$2,480.00</text>
    <text x="852" y="440" text-anchor="end" font-family="${mono}" font-size="15" fill="${C.muted}">Due Dec 15</text>
    ${check(48, 492, 26, C.ember, 3)}
    <text x="86" y="512" font-size="16" fill="${C.ink}">Delivered, no chasing needed</text>
  </g>`);

// 6 — due
art["invoice-due"] = shell(900, 600, `
  ${top()}
  <g font-family="${sans}">
    <text x="48" y="128" font-size="14" fill="${C.muted}">INVOICE WINDOW</text>
    <text x="48" y="216" font-family="${serif}" font-size="84" fill="${C.ink}">Dec 1 — 15</text>
    <line x1="48" y1="286" x2="852" y2="286" stroke="${C.rule}" stroke-width="2"/>
    <circle cx="48" cy="286" r="11" fill="${C.ember}"/><circle cx="852" cy="286" r="11" fill="${C.ember}"/>
    <circle cx="408" cy="286" r="11" fill="${C.emberDeep}"/>
    <text x="48" y="326" font-size="14" fill="${C.muted}">Sent</text>
    <text x="408" y="326" text-anchor="middle" font-size="14" fill="${C.emberDeep}">Reminder</text>
    <text x="852" y="326" text-anchor="end" font-size="14" fill="${C.muted}">Paid</text>
    <text x="48" y="448" font-size="17" fill="${C.ink2}">Due Dec 15</text>
    <text x="852" y="448" text-anchor="end" font-family="${mono}" font-size="28" fill="${C.ink}">$2,480.00</text>
    <rect x="48" y="492" width="804" height="48" rx="8" fill="${C.emberSoft}"/>
    <text x="72" y="522" font-size="15" fill="${C.emberDeep}">Paid in full, marked paid automatically</text>
    <text x="828" y="522" text-anchor="end" font-family="${mono}" font-size="14" fill="${C.emberDeep}">Dec 10</text>
  </g>`);

for (const [name, svg] of Object.entries(art)) writeFileSync(`${OUT}/${name}.svg`, svg);

// Portrait slot for the helix: a tall invoice seal, not a person.
writeFileSync(`${OUT}/invoice-seal.svg`, shell(480, 640, `
  <rect x="0" y="0" width="480" height="640" fill="${C.card}"/>
  <g font-family="${sans}">
    <text x="40" y="58" font-size="12" fill="${C.muted}">INVOICE</text>
    <text x="40" y="100" font-family="${mono}" font-size="19" fill="${C.ink}">INV-0142</text>
    <line x1="40" y1="124" x2="440" y2="124" stroke="${C.rule}"/>
    <text x="40" y="180" font-family="${serif}" font-size="34" fill="${C.ink}">Costa Design</text>
    <text x="40" y="216" font-family="${serif}" font-size="34" fill="${C.ink}">Studio</text>
    <text x="40" y="390" font-family="${mono}" font-size="46" fill="${C.ink}">$2,480.00</text>
    <text x="40" y="424" font-size="13" fill="${C.muted}">Due Dec 15</text>
    <rect x="40" y="480" width="400" height="1" fill="${C.rule}"/>
    <circle cx="86" cy="550" r="34" fill="${C.ember}"/>
    ${flame(70, 534, 32, C.paper, 4)}
    <text x="136" y="545" font-size="15" fill="${C.ink}">Paid in full</text>
    <text x="136" y="568" font-family="${mono}" font-size="12" fill="${C.ember}">Dec 10</text>
  </g>`, { field: C.card }));

// Studio artifacts for the curved band (16:9).
const studio = {};

studio["studio-brand"] = shell(900, 506, `
  <rect x="0" y="0" width="900" height="506" fill="${C.raised}"/>
  <g font-family="${sans}">
    <text x="44" y="48" font-size="12" fill="${C.muted}">COSTA DESIGN STUDIO</text>
    <text x="44" y="96" font-size="12" fill="${C.ember}">Brand identity, phase 2</text>
    <text x="44" y="300" font-family="${serif}" font-size="210" fill="${C.ink}" letter-spacing="-8">Aa</text>
    <g>
      <rect x="620" y="160" width="90" height="90" rx="45" fill="${C.ember}"/>
      <rect x="720" y="160" width="90" height="90" rx="45" fill="${C.ink}"/>
      <rect x="620" y="260" width="190" height="90" rx="12" fill="${C.card}" stroke="${C.rule}"/>
    </g>
    <text x="44" y="452" font-size="13" fill="${C.ink2}">Wordmark, palette, specimen</text>
    <text x="856" y="452" text-anchor="end" font-family="${mono}" font-size="12" fill="${C.muted}">01 / 03</text>
  </g>`, { field: C.card });

studio["studio-icons"] = shell(900, 506, `
  <g font-family="${sans}">
    <text x="44" y="48" font-size="12" fill="${C.muted}">COSTA DESIGN STUDIO</text>
    <text x="44" y="96" font-size="12" fill="${C.ember}">Icon set, 24 glyphs</text>
  </g>
  <g transform="translate(44 136)" fill="none" stroke="${C.ink}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    ${Array.from({ length: 24 }, (_, i) => {
      const x = (i % 8) * 102, y = Math.floor(i / 8) * 92;
      const shape = [
        '<circle cx="28" cy="28" r="15"/>',
        '<rect x="13" y="13" width="30" height="30" rx="4"/>',
        '<path d="M13 28h30M28 13v30"/>',
        '<path d="M14 40 28 14l14 26z"/>',
        '<path d="M13 28c8-12 22-12 30 0-8 12-22 12-30 0z"/>',
        '<path d="M16 20h24v16H16zM22 20v-6h12v6"/>',
        '<path d="M28 13v30M14 22h28M14 34h28"/>',
        '<path d="M13 22c10-6 20-6 30 0v12c-10 6-20 6-30 0z"/>',
      ][i % 8];
      return `<g transform="translate(${x} ${y})">${shape}</g>`;
    }).join("")}
  </g>
  <text x="44" y="452" font-size="13" fill="${C.ink2}">24 glyphs, one stroke weight</text>
  <text x="856" y="452" text-anchor="end" font-family="${mono}" font-size="12" fill="${C.muted}">02 / 03</text>`, { field: C.card });

studio["studio-print"] = shell(900, 506, `
  <g font-family="${sans}">
    <text x="44" y="48" font-size="12" fill="${C.muted}">COSTA DESIGN STUDIO</text>
    <text x="44" y="96" font-size="12" fill="${C.ember}">Print handoff files</text>
  </g>
  <g transform="translate(44 132)">
    <rect x="0" y="0" width="230" height="296" fill="${C.card}" stroke="${C.rule}"/>
    <rect x="24" y="24" width="182" height="120" fill="${C.raised}"/>
    <rect x="24" y="164" width="130" height="8" fill="${C.ink}"/>
    <rect x="24" y="184" width="156" height="6" fill="${C.rule}"/>
    <rect x="24" y="200" width="92" height="6" fill="${C.rule}"/>
    <rect x="258" y="0" width="230" height="296" fill="${C.ink}"/>
    <rect x="282" y="24" width="182" height="120" fill="${C.ember}"/>
    <rect x="282" y="164" width="130" height="8" fill="${C.paper}"/>
    <rect x="282" y="184" width="156" height="6" fill="${C.muted}"/>
    <rect x="516" y="0" width="230" height="296" fill="${C.raised}" stroke="${C.rule}"/>
    <g stroke="${C.muted}" stroke-width="1" fill="none">
      <path d="M536 20h30M536 20v30M726 20h-30M726 20v30M536 276h30M536 276v-30M726 276h-30M726 276v-30"/>
    </g>
    <circle cx="631" cy="148" r="54" fill="${C.card}" stroke="${C.rule}"/>
    ${flame(611, 128, 40, C.ember, 3)}
  </g>
  <text x="44" y="452" font-size="13" fill="${C.ink2}">Press-ready, three pieces</text>
  <text x="856" y="452" text-anchor="end" font-family="${mono}" font-size="12" fill="${C.muted}">03 / 03</text>`, { field: C.card });

studio["studio-total"] = shell(900, 506, `
  <g font-family="${sans}">
    <text x="44" y="48" font-size="12" fill="${C.muted}">INV-0142</text>
    <text x="44" y="100" font-size="13" fill="${C.ember}">Total due</text>
    <text x="44" y="214" font-family="${mono}" font-size="92" fill="${C.ink}" letter-spacing="-5">$2,480.00</text>
    <text x="44" y="252" font-size="14" fill="${C.muted}">Due Dec 15</text>
    <g font-family="${sans}" font-size="14" fill="${C.ink2}">
      <text x="44" y="332">Brand identity, phase 2</text><text x="856" y="332" text-anchor="end" font-family="${mono}">$1,800.00</text>
      <line x1="44" y1="354" x2="856" y2="354" stroke="${C.rule}"/>
      <text x="44" y="388">Icon set, 24 glyphs</text><text x="856" y="388" text-anchor="end" font-family="${mono}">$560.00</text>
      <line x1="44" y1="410" x2="856" y2="410" stroke="${C.rule}"/>
      <text x="44" y="444">Print handoff files</text><text x="856" y="444" text-anchor="end" font-family="${mono}">$120.00</text>
    </g>
  </g>`, { field: C.card });

studio["studio-trail"] = shell(900, 506, `
  <g font-family="${sans}">
    <text x="44" y="48" font-size="12" fill="${C.muted}">INVOICE TRAIL</text>
    <text x="44" y="108" font-family="${serif}" font-size="44" fill="${C.ink}">Three quiet steps</text>
    <g font-size="13">
      <text x="44" y="170" fill="${C.muted}">DEC 1</text>
      <text x="130" y="170" fill="${C.ink}">Sent to billing@costastudio.com</text>
      <text x="856" y="170" text-anchor="end" font-family="${mono}" fill="${C.muted}">01</text>
      <line x1="44" y1="196" x2="856" y2="196" stroke="${C.rule}"/>
      <text x="44" y="252" fill="${C.muted}">DEC 8</text>
      <text x="130" y="252" fill="${C.ink}">Reminder sent, 7 days before due date</text>
      <text x="856" y="252" text-anchor="end" font-family="${mono}" fill="${C.muted}">02</text>
      <line x1="44" y1="278" x2="856" y2="278" stroke="${C.rule}"/>
      <text x="44" y="334" fill="${C.ember}">DEC 10</text>
      <text x="130" y="334" fill="${C.ink}" font-weight="600">Paid in full, marked paid automatically</text>
      <text x="856" y="334" text-anchor="end" font-family="${mono}" fill="${C.ember}">03</text>
      <line x1="44" y1="360" x2="856" y2="360" stroke="${C.rule}"/>
    </g>
    <rect x="44" y="402" width="812" height="52" rx="8" fill="${C.emberSoft}"/>
    <text x="64" y="434" font-size="14" fill="${C.emberDeep}">No chasing, no manual marking</text>
    <text x="836" y="434" text-anchor="end" font-family="${mono}" font-size="13" fill="${C.emberDeep}">Dec 10</text>
  </g>`, { field: C.card });

studio["studio-due"] = shell(900, 506, `
  <g font-family="${sans}">
    <text x="44" y="48" font-size="12" fill="${C.muted}">INV-0142</text>
    <text x="44" y="150" font-family="${serif}" font-size="92" fill="${C.ink}">Due Dec 15</text>
    <text x="44" y="196" font-size="14" fill="${C.ink2}">Costa Design Studio</text>
    <g transform="translate(44 260)">
      <rect x="0" y="0" width="812" height="2" fill="${C.rule}"/>
      <circle cx="0" cy="1" r="10" fill="${C.ember}"/>
      <circle cx="360" cy="1" r="10" fill="${C.emberDeep}"/>
      <circle cx="812" cy="1" r="10" fill="${C.ember}"/>
      <text x="0" y="36" font-size="12" fill="${C.muted}">Sent</text>
      <text x="360" y="36" text-anchor="middle" font-size="12" fill="${C.emberDeep}">Reminder</text>
      <text x="812" y="36" text-anchor="end" font-size="12" fill="${C.muted}">Paid</text>
    </g>
    <text x="44" y="390" font-size="15" fill="${C.ink2}">7 days before due date</text>
    <text x="856" y="390" text-anchor="end" font-family="${mono}" font-size="15" fill="${C.ink}">$2,480.00</text>
    <rect x="44" y="426" width="812" height="40" rx="6" fill="${C.raised}"/>
    <text x="64" y="452" font-size="13" fill="${C.ink2}">Free to start</text>
    <text x="836" y="452" text-anchor="end" font-family="${mono}" font-size="12" fill="${C.muted}">Dec 8</text>
  </g>`, { field: C.card });

for (const [name, svg] of Object.entries(studio)) writeFileSync(`${OUT}/${name}.svg`, svg);

// Favicon: ember flame on paper.
writeFileSync("public/favicon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="7" fill="${C.paper}"/>
  <g transform="translate(4 4)" fill="none" stroke="${C.ember}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>
  </g>
</svg>`);

console.log("artwork written:", [...Object.keys(art), ...Object.keys(studio)].length + 2, "files");
