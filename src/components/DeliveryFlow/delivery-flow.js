/*
 * <delivery-flow> : "How I work" section for a product-focused engineer's portfolio.
 * Eight animated stages, from a customer's ask to a product in users' hands.
 * Plain web component: no dependencies, styles kept inside its shadow root.
 *
 * Use in any page:   <script type="module" src="delivery-flow.js"></script>
 *                    <delivery-flow></delivery-flow>
 * Use in React:      import './delivery-flow.js';  then  <delivery-flow />
 * Optional attributes: heading, lede (replace the default copy), no-autoplay.
 * Motion stops under prefers-reduced-motion: the stages are then picked by hand.
 */

const STEPS = [
  { id: 'ask', name: 'Listen', title: 'Understand the ask', dur: 5600,
    text: 'I start with the customer, not the code. A loose request becomes clear outcomes and a definition of done that we both agree on.',
    tags: ['Discovery', 'Acceptance criteria'] },
  { id: 'plan', name: 'Plan', title: 'Turn it into tasks', dur: 5200,
    text: 'The outcomes become small user stories with estimates and an order, so progress is visible from the first day.',
    tags: ['User stories', 'Estimates', 'GitLab issues'] },
  { id: 'design', name: 'Design', title: 'Design the system', dur: 6200,
    text: 'I sketch the architecture: clients, API, services, data and events, and write down the trade-offs before building.',
    tags: ['System design', 'GraphQL schema', 'Trade-offs'] },
  { id: 'split', name: 'Split', title: 'Break it into paths', dur: 5400,
    text: 'The work splits into frontend, backend and platform paths that move in parallel and merge back through review.',
    tags: ['Git branching', 'Code review'] },
  { id: 'build', name: 'Build', title: 'Build both ends', dur: 6400,
    text: 'React and Angular screens on one side, Node.js and Python services on the other, joined by a typed GraphQL contract.',
    tags: ['React', 'Angular', 'Node.js', 'Python', 'GraphQL'] },
  { id: 'ship', name: 'Automate', title: 'Ship through CI/CD', dur: 5800,
    text: 'Every commit is linted, tested, packaged as an image and deployed by the pipeline, never by hand.',
    tags: ['GitLab CI/CD', 'Automated tests', 'Docker'] },
  { id: 'run', name: 'Run', title: 'Run it in the cloud', dur: 6000,
    text: 'Containers on Kubernetes and serverless functions on AWS, all defined in Terraform and scaled with demand.',
    tags: ['AWS', 'Kubernetes', 'Terraform'] },
  { id: 'deliver', name: 'Deliver', title: "Put it in users' hands", dur: 6600,
    text: 'The release reaches real users. Their feedback goes straight back into the next plan, and the loop starts again.',
    tags: ['Release', 'Monitoring', 'Feedback loop'] }
];

/* Recruiter copy: same eight stages, outcome-first wording. Developer uses STEPS as written. */
const RECRUITER = {
  heading: 'From a clear brief to a product that works for users',
  lede: 'Every project follows the same path: agreed outcomes, visible progress, and releases that reach users reliably.',
  steps: {
    ask: { title: 'Agree on the outcome', text: 'We start by agreeing what success looks like in plain terms, before any build work begins.', tags: ['Clear scope', 'Agreed success measures'] },
    plan: { title: 'Make progress visible', text: 'Work is broken into small deliverables with estimates, so progress is visible from the first week.', tags: ['Visible progress', 'Realistic estimates'] },
    design: { title: 'Design for growth', text: 'The system is mapped with its trade-offs and costs noted, so the product can grow without rework.', tags: ['Scalable design', 'Cost awareness'] },
    split: { title: 'Work in parallel', text: 'Frontend, backend and platform work moves at the same time and is reviewed before it is merged.', tags: ['Parallel delivery', 'Quality review'] },
    build: { title: 'Build the full product', text: 'Both the user-facing screens and the services behind them are built and connected end to end.', tags: ['Web and mobile', 'Reliable services'] },
    ship: { title: 'Release with confidence', text: 'Every change is checked and deployed automatically, so releases are predictable and low risk.', tags: ['Automated checks', 'Predictable releases'] },
    run: { title: 'Run it reliably', text: 'The product runs on cloud infrastructure that scales with demand and is defined as code.', tags: ['Scales with demand', 'Infrastructure as code'] },
    deliver: { title: 'Get it to users and learn', text: 'The release reaches real users, and their feedback shapes the next round of work.', tags: ['User feedback', 'Continuous improvement'] }
  }
};

const ICONS = {
  ask: 'M4 5h16v11H10l-6 4z',
  plan: 'M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01',
  design: 'M3 4h7v6H3zM14 14h7v6h-7zM6.5 10v3.5a3 3 0 0 0 3 3H14',
  split: 'M6 3v18M6 15c0-5 12-3 12-9M18 3v3',
  build: 'M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14',
  ship: 'M3 12h4l3-7 4 14 3-7h4',
  run: 'M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6 11.5 3.3 3.3 0 0 0 7 18z',
  deliver: 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5'
};

const css = `
:host{display:block;container-type:inline-size;--c1:var(--bg-surface,#ffffff);--ln:var(--border,rgba(0,0,0,.12));--ink:var(--fg,#0f172a);--mut:var(--fg-2,#334155);--green:#34d399;--blue:#7cb7ff;--amber:#fbbf24;--e:cubic-bezier(.2,.75,.2,1);
 color:var(--ink);font-family:inherit}
*{box-sizing:border-box;min-width:0}
.df{font-family:var(--df-font,Inter),ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;line-height:1.5}
.head{max-width:760px;margin:0 0 28px}
.head h2{margin:0;font-size:clamp(28px,4.2cqi,44px);line-height:1.08;font-weight:700;letter-spacing:-.02em}
.head p{margin:14px 0 0;color:var(--mut);font-size:17px;max-width:62ch}
.body{display:grid;grid-template-columns:220px minmax(0,1fr);gap:28px;align-items:start}
.rail{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px;position:relative}
.rail button{all:unset;box-sizing:border-box;cursor:pointer;display:grid;grid-template-columns:34px 1fr;align-items:center;gap:10px;
 width:100%;padding:9px 10px;border-radius:12px;color:var(--mut);font-size:15px;font-weight:500;position:relative;overflow:hidden;transition:color .25s,background .25s}
.rail button:hover{color:var(--ink);background:var(--bg-card,rgba(0,0,0,.025))}
.rail button:focus-visible{outline:2px solid var(--accent,#f2c078);outline-offset:2px}
.rail svg{width:34px;height:34px;padding:7px;border-radius:10px;border:1px solid var(--ln);fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;transition:all .25s}
.rail .done{color:var(--fg-2,#334155)}
.rail .done svg{border-color:rgba(52,211,153,.35);color:var(--green)}
.rail [aria-selected=true]{color:var(--ink);background:var(--c1)}
.rail [aria-selected=true] svg{color:#0b0f17;background:var(--accent,#f2c078);border-color:var(--accent,#f2c078)}
.rail .bar{position:absolute;left:10px;right:10px;bottom:3px;height:2px;background:var(--accent,#f2c078);transform-origin:0 50%;transform:scaleX(0);opacity:.8}
.panel{display:grid;gap:18px}
.stage{--ink:#e9eef6;--mut:#8b97aa;--c1:#0f1624;--ln:rgba(255,255,255,.09);--gold:#f2c078;color:var(--ink);position:relative;aspect-ratio:16/10;border-radius:20px;overflow:hidden;border:1px solid var(--ln);
 background:radial-gradient(120% 90% at 85% 0%,rgba(242,192,120,.10),transparent 55%),radial-gradient(90% 80% at 0% 100%,rgba(124,183,255,.08),transparent 60%),#0b111c}
.stage::before{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.07) 1px,transparent 1px);background-size:22px 22px;mask-image:linear-gradient(#000,transparent 85%)}
.canvas{position:absolute;left:0;top:0;width:640px;height:400px;transform-origin:0 0}
.cap{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 16px;align-items:start}
.cap h3{margin:0;font-size:20px;font-weight:650;letter-spacing:-.01em}
.cap p{margin:0;grid-column:1;color:var(--mut);font-size:16px;max-width:64ch}
.tags{grid-column:1;display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}
.tags span{font-size:13px;padding:4px 11px;border-radius:99px;border:1px solid var(--ln);color:var(--fg-2,#334155);background:var(--bg-card,rgba(0,0,0,.025))}
.ctl{grid-column:2;grid-row:1/span 3;display:flex;gap:8px}
.ctl button{all:unset;cursor:pointer;width:44px;height:44px;border-radius:50%;border:1px solid var(--ln);display:grid;place-items:center;color:var(--ink)}
.ctl button:hover{background:var(--c1)}
.ctl button:focus-visible{outline:2px solid var(--accent,#f2c078);outline-offset:2px}
.ctl svg{width:18px;height:18px;fill:currentColor}
@container (max-width:780px){
 .body{grid-template-columns:minmax(0,1fr);gap:16px}
 .rail{flex-direction:row;overflow-x:auto;scroll-snap-type:x mandatory;gap:6px;padding-bottom:4px;scrollbar-width:none}
 .rail li{flex:none;scroll-snap-align:start}
 .rail button{grid-template-columns:28px auto;padding:7px 12px 7px 8px;font-size:14px;gap:8px}
 .rail svg{width:28px;height:28px;padding:5px}
 .stage{border-radius:14px}
 .cap h3{font-size:18px}.cap p{font-size:15px}
}

/* ---- stage drawing ---- */
.sc{position:absolute;inset:0;opacity:0;visibility:hidden;transition:opacity .45s,visibility 0s .45s;font-size:13px;color:var(--ink)}
.sc.on{opacity:1;visibility:visible;transition:opacity .45s}
.ab{position:absolute}
.svg{position:absolute;left:0;top:0;overflow:visible}
.card{position:absolute;background:var(--c1);border:1px solid var(--ln);border-radius:12px;box-shadow:0 12px 30px rgba(0,0,0,.35)}
.mut{color:var(--mut)}
.mono{font-family:"JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
.chip{display:inline-flex;align-items:center;gap:5px;padding:2px 8px;border-radius:99px;font-size:11px;font-weight:650;white-space:nowrap}
.fe{color:var(--blue);background:rgba(124,183,255,.13)}.be{color:var(--gold);background:rgba(242,192,120,.13)}.ops{color:var(--green);background:rgba(52,211,153,.13)}
.ok{color:var(--green)}
.dr{stroke-dasharray:1;fill:none}
mark{color:inherit;background:linear-gradient(rgba(242,192,120,.28),rgba(242,192,120,.28)) no-repeat 0 100%/100% 42%;border-radius:2px}
.sc.on .a{animation:rise .7s var(--e) var(--d,0s) both}
.sc.on .l{animation:slide .6s var(--e) var(--d,0s) both}
.sc.on .p{animation:pop .55s cubic-bezier(.3,1.45,.5,1) var(--d,0s) both}
.sc.on .dr{animation:draw 1s ease-in-out var(--d,0s) both}
.sc.on .ty{animation:type .55s steps(24,end) var(--d,0s) both}
.sc.on .gy{animation:gy .8s var(--e) var(--d,0s) both}
.sc.on .dn{animation:dn .7s var(--e) var(--d,0s) both}
.sc.on mark{animation:hl .7s ease var(--d,0s) both}
.sc.on .pulse{animation:pulse 2.4s ease-in-out var(--d,0s) infinite}
@keyframes rise{from{opacity:0;transform:translateY(14px)}}
@keyframes slide{from{opacity:0;transform:translateX(-22px)}}
@keyframes pop{from{opacity:0;transform:scale(.6)}}
@keyframes draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes type{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
@keyframes gy{from{transform:scaleY(0)}}
@keyframes dn{from{opacity:0;transform:translateY(-36px)}}
@keyframes hl{from{background-size:0 42%}}
@keyframes pulse{0%,100%{box-shadow:0 0 0 0 rgba(52,211,153,.35)}50%{box-shadow:0 0 0 8px rgba(52,211,153,0)}}
.paused *{animation-play-state:paused!important}
@media (prefers-reduced-motion:reduce){
 .sc,.sc.on{transition:none}
 .sc.on *{animation:none!important}
 .pk{display:none}
 .rail .bar{display:none}
}
`;

const ico = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const svg = (inner) => `<svg class="svg" width="640" height="400" viewBox="0 0 640 400" aria-hidden="true">${inner}</svg>`;
const PX = new Set(['left', 'top', 'width', 'height']);
const st = (o) => Object.entries(o).map(([k, v]) => `${k}:${PX.has(k) && typeof v === 'number' ? v + 'px' : v}`).join(';');
const at = (x, y, extra = {}) => st({ left: x, top: y, ...extra });

/* ---------- scene 1: the ask ---------- */
const sAsk = () => `
${svg(`
 <path class="dr" pathLength="1" style="--d:2.3s" d="M336 150 C364 150 364 109 394 109" stroke="#f2c078" stroke-opacity=".55" stroke-width="1.5"/>
 <path class="dr" pathLength="1" style="--d:2.45s" d="M336 150 C364 150 364 175 394 175" stroke="#f2c078" stroke-opacity=".55" stroke-width="1.5"/>
 <path class="dr" pathLength="1" style="--d:2.6s" d="M336 150 C364 150 364 241 394 241" stroke="#f2c078" stroke-opacity=".55" stroke-width="1.5"/>`)}
<div class="ab a" style="${at(36, 44, { '--d': '.1s', display: 'flex', 'align-items': 'center', gap: '10px' })}">
 <span style="width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,#f2c078,#e08e5a);display:grid;place-items:center;color:#1a1206;font-weight:700">R</span>
 <span><b style="display:block;font-size:13.5px">Customer</b><span class="mut" style="font-size:12px">Runs three grocery stores</span></span>
</div>
<div class="card a" style="${at(36, 92, { width: 300, padding: '14px 16px', 'font-size': '15px', 'line-height': '1.5', 'border-radius': '4px 16px 16px 16px', '--d': '.35s' })}">
 I want to see my stores' <mark style="--d:1.5s">sales on my phone</mark> every evening, and know <mark style="--d:1.9s">before an item runs out</mark>.
</div>
${[['Need', 'Daily sales on mobile', 86], ['Need', 'Low-stock alerts', 152], ['Rule', 'Owner-only revenue', 218]].map(([k, t, y], i) => `
<div class="card l" style="${at(394, y, { width: 214, padding: '11px 12px', '--d': (2.7 + i * .2) + 's', display: 'flex', gap: '8px', 'align-items': 'center' })}">
 <span class="chip be">${k}</span><span style="font-weight:600;font-size:13px">${t}</span></div>`).join('')}
<div class="card a" style="${at(36, 250, { width: 300, padding: '12px 14px', '--d': '3.5s' })}">
 <div class="mut" style="font-size:11.5px;font-weight:600;margin-bottom:6px">Done when</div>
 ${['Sales load in under 2 s on a phone', 'An alert fires below the reorder level', 'Staff accounts cannot see revenue'].map((t, i) => `
 <div class="a" style="display:flex;gap:8px;align-items:center;font-size:12.5px;margin-top:3px;--d:${3.8 + i * .25}s"><span class="ok">✓</span>${t}</div>`).join('')}
</div>`;

/* ---------- scene 2: tasks ---------- */
const TICKETS = [
  ['SHOP-101', 'Sales summary API', ['be', 'Backend'], 3],
  ['SHOP-102', 'Dashboard screen, mobile first', ['fe', 'Frontend'], 5],
  ['SHOP-103', 'Low-stock alert job', ['be', 'Backend'], 3],
  ['SHOP-104', 'Owner and staff roles', ['fe', 'Full stack'], 3],
  ['SHOP-105', 'Pipeline and infrastructure as code', ['ops', 'Platform'], 5]
];
const sPlan = () => `
<div class="ab a" style="${at(36, 34, { '--d': '.05s', width: 568, display: 'flex', 'justify-content': 'space-between', 'align-items': 'center' })}">
 <b style="font-size:15px">Sprint 1 backlog</b><span class="mut" style="font-size:12px">5 stories · 19 points</span></div>
${TICKETS.map(([id, t, [c, lab], pts], i) => `
<div class="card l" style="${at(36, 70 + i * 60, { width: 568, height: 48, padding: '0 14px', '--d': (.3 + i * .28) + 's', display: 'grid', 'grid-template-columns': '78px 1fr auto 30px', 'align-items': 'center', gap: '12px' })}">
 <span class="mono mut" style="font-size:11.5px">${id}</span><span style="font-weight:600;font-size:13.5px">${t}</span>
 <span class="chip ${c}">${lab}</span>
 <span style="width:26px;height:26px;border-radius:50%;border:1px solid var(--ln);display:grid;place-items:center;font-size:12px;font-weight:650">${pts}</span></div>`).join('')}
<div class="ab a" style="${at(36, 372, { '--d': '2.4s', display: 'flex', gap: '16px', 'font-size': '12px' })}" >
 <span class="mut">Ordered by customer value</span><span class="mut">·</span><span class="mut">Each story has a definition of done</span></div>`;

/* ---------- scene 3: system design ---------- */
const NODES = [
  ['Web and mobile', 'React', 24, 171, 'fe', .2],
  ['API gateway', 'GraphQL', 184, 171, 'be', .55],
  ['Sales service', 'Node.js', 344, 96, 'be', .9],
  ['Database', 'PostgreSQL', 504, 96, 'be', 1.25],
  ['Stock watcher', 'Python · Lambda', 344, 246, 'ops', 1.6],
  ['Notifications', 'Push · SNS', 504, 246, 'ops', 1.95]
];
const P_MAIN = 'M142 200 H184 M302 200 C323 200 323 125 344 125 M462 125 H504';
const sDesign = () => `
${svg(`
 <g stroke="rgba(255,255,255,.28)" stroke-width="1.5">
  <path class="dr" pathLength="1" style="--d:.5s" d="M142 200 H184"/>
  <path class="dr" pathLength="1" style="--d:.85s" d="M302 200 C323 200 323 125 344 125"/>
  <path class="dr" pathLength="1" style="--d:1.2s" d="M462 125 H504"/>
  <path class="dr" pathLength="1" style="--d:1.55s" d="M563 154 C563 205 403 195 403 246"/>
  <path class="dr" pathLength="1" style="--d:1.9s" d="M462 275 H504"/>
 </g>
 <path class="dr" pathLength="1" style="--d:2.3s" d="M563 304 C563 372 83 372 83 229" stroke="#34d399" stroke-opacity=".6" stroke-width="1.5" stroke-dasharray="4 5"/>
 <circle class="pk" r="4.5" fill="#f2c078"><animateMotion dur="2.2s" begin="2.6s" repeatCount="indefinite" path="M142 200 H302 C323 200 323 125 344 125 H504"/></circle>
 <circle class="pk" r="4.5" fill="#34d399"><animateMotion dur="2.6s" begin="3.1s" repeatCount="indefinite" path="M403 246 V275 H563 V304 C563 372 83 372 83 229"/></circle>`)}
<div class="ab a mut" style="${at(24, 26, { width: 300, 'font-size': '12px', 'line-height': '1.45', '--d': '3.2s' })}">
 <b style="color:var(--gold);font-weight:600">Trade-off:</b> containers for the steady API, serverless for the bursty alert job.</div>
<div class="ab a mut" style="${at(552, 188, { 'font-size': '11px', '--d': '1.9s' })}">stock events</div>
<div class="ab a" style="${at(250, 352, { 'font-size': '11px', color: 'var(--green)', '--d': '2.6s' })}">push alert to the owner's phone</div>
${NODES.map(([t, s, x, y, c, d]) => `
<div class="card p" style="${at(x, y, { width: 118, height: 58, padding: '9px 11px', '--d': d + 's' })}">
 <div style="font-weight:650;font-size:12.5px">${t}</div><div class="chip ${c}" style="margin-top:4px;padding:1px 7px;font-size:10.5px">${s}</div></div>`).join('')}`;

/* ---------- scene 4: split into paths ---------- */
const LANES = [
  ['feature/dashboard-ui', 'Frontend', '#7cb7ff', 110, 70, 552],
  ['feature/sales-api', 'Backend', '#f2c078', 185, 92, 530],
  ['infra/pipeline', 'Platform', '#34d399', 260, 114, 508]
];
const sSplit = () => `
${svg(`
 <path class="dr" pathLength="1" style="--d:.1s" d="M24 330 H600" stroke="rgba(255,255,255,.35)" stroke-width="2.5"/>
 ${LANES.map(([, , col, y, x0, x1], i) => `
 <path class="dr" pathLength="1" style="--d:${.5 + i * .25}s;animation-duration:2.6s" d="M${x0} 330 C${x0 + 34} 330 ${x0 + 20} ${y} ${x0 + 60} ${y} H${x1 - 60} C${x1 - 20} ${y} ${x1 - 34} 330 ${x1} 330" stroke="${col}" stroke-width="2.5"/>
 ${[0, 1, 2, 3].map(k => `<circle class="p" style="--d:${1.1 + i * .25 + k * .35}s;transform-origin:${x0 + 110 + k * ((x1 - x0 - 200) / 3)}px ${y}px" cx="${x0 + 110 + k * ((x1 - x0 - 200) / 3)}" cy="${y}" r="6" fill="#0b111c" stroke="${col}" stroke-width="2.5"/>`).join('')}`).join('')}
 <circle cx="24" cy="330" r="6" fill="rgba(255,255,255,.6)"/>`)}
<div class="ab a mono mut" style="${at(24, 344, { 'font-size': '11.5px', '--d': '.2s' })}">main</div>
${LANES.map(([b, lab, col, y, x0], i) => `
<div class="ab a" style="${at(x0 + 72, y - 32, { '--d': (.9 + i * .25) + 's', display: 'flex', gap: '8px', 'align-items': 'center' })}">
 <span class="mono" style="font-size:11.5px;color:${col}">${b}</span><span class="mut" style="font-size:11px">${lab}</span></div>`).join('')}
<div class="card a" style="${st({ right: '24px', top: '24px', padding: '7px 11px', 'font-size': '12px', '--d': '2.9s', display: 'flex', gap: '8px', 'align-items': 'center' })}">
 <span class="ok">✓</span> Every path merges after code review</div>
<div class="ab p" style="${at(568, 318, { '--d': '3.4s' })}"><span class="chip ops pulse" style="font-size:12px;padding:5px 10px">v1.0</span></div>`;

/* ---------- scene 5: build both ends ---------- */
const K = (s) => `<span style="color:#7cb7ff">${s}</span>`, T = (s) => `<span style="color:#f2c078">${s}</span>`, M = (s) => `<span style="color:#6e7a8e">${s}</span>`;
const CODE = [
  `${K('type')} ${T('Query')} {`,
  `  salesSummary(day: ${T('Date')}!): ${T('Summary')}`,
  `}`,
  `${K('type')} ${T('Summary')} {`,
  `  total: ${T('Money')}!`,
  `  lowStock: [${T('Item')}!]!`,
  `}`,
  ``,
  `${K('const')} resolvers = {`,
  `  Query: {`,
  `    salesSummary: (_, { day }, ctx) =>`,
  `      ctx.sales.summarise(ctx.store, day),`,
  `  },`,
  `};`
];
const BARS = [38, 52, 44, 61, 57, 72, 86];
const sBuild = () => `
<div class="card a" style="${at(24, 30, { width: 344, height: 338, background: '#0a0f19', overflow: 'hidden', '--d': '.05s' })}">
 <div style="display:flex;align-items:center;gap:6px;padding:10px 12px;border-bottom:1px solid var(--ln)">
  <i style="width:8px;height:8px;border-radius:50%;background:#3a4456"></i><i style="width:8px;height:8px;border-radius:50%;background:#3a4456"></i><i style="width:8px;height:8px;border-radius:50%;background:#3a4456"></i>
  <span class="mono mut" style="font-size:11px;margin-left:8px">sales.graphql · resolvers.ts</span></div>
 <div class="mono" style="padding:10px 14px;font-size:11.8px;line-height:20.5px">
 ${CODE.map((l, i) => `<div class="ty" style="white-space:pre;--d:${.35 + i * .2}s"><span style="color:#3b4557;display:inline-block;width:20px">${i + 1}</span>${l || ' '}</div>`).join('')}
 </div></div>
${svg(`<path class="dr" pathLength="1" style="--d:3.2s" d="M368 200 H392" stroke="#f2c078" stroke-width="1.5"/>`)}
<div class="card a" style="${at(392, 30, { width: 224, height: 338, padding: '16px', '--d': '1.2s' })}">
 <div class="mut" style="font-size:11.5px">Today's sales · Store 2</div>
 <div class="a" style="font-size:28px;font-weight:700;letter-spacing:-.02em;margin-top:2px;--d:3.4s">₹48,250</div>
 <div style="display:flex;align-items:flex-end;gap:7px;height:96px;margin-top:14px;border-bottom:1px solid var(--ln)">
  ${BARS.map((h, i) => `<i class="gy" style="flex:1;height:${h}%;border-radius:4px 4px 0 0;transform-origin:50% 100%;background:${i === 6 ? 'var(--gold)' : 'rgba(242,192,120,.28)'};--d:${3.5 + i * .08}s"></i>`).join('')}</div>
 <div class="mut" style="display:flex;justify-content:space-between;font-size:10px;margin-top:4px">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => `<span style="flex:1;text-align:center">${d}</span>`).join('')}</div>
 <div class="mut" style="font-size:11.5px;margin-top:14px">Low stock</div>
 ${[['Basmati rice 5 kg', '4 left'], ['Sunflower oil 1 L', '7 left']].map(([n, q], i) => `
 <div class="a" style="display:flex;justify-content:space-between;align-items:center;margin-top:7px;font-size:12.5px;--d:${4.3 + i * .2}s">
  <span>${n}</span><span class="chip" style="color:var(--amber);background:rgba(251,191,36,.13)">${q}</span></div>`).join('')}
</div>
<div class="ab a" style="${at(24, 374, { 'font-size': '11px', '--d': '3.3s', width: 592, display: 'flex', 'justify-content': 'space-between' })}">
 <span class="chip be">Backend · typed schema</span><span class="chip fe">Frontend · same types</span></div>`;

/* ---------- scene 6: CI/CD ---------- */
const STAGES = ['Commit', 'Lint', 'Test', 'Build image', 'Deploy'];
const LOG = [
  ['$ eslint . && ruff check .', 'clean'],
  ['$ npm test && pytest', 'all suites passed'],
  ['$ docker build -t sales-api:1.4.0 .', 'pushed'],
  ['$ kubectl rollout status deploy/sales-api', 'ready']
];
const sShip = () => `
<div class="ab a" style="${at(28, 32, { '--d': '.05s', width: 584, display: 'flex', 'justify-content': 'space-between', 'align-items': 'center' })}">
 <b style="font-size:15px">Pipeline <span class="mono mut" style="font-weight:400;font-size:12px">.gitlab-ci.yml</span></b>
 <span class="mono mut" style="font-size:11.5px">a3f9c2e · Add low-stock alert</span></div>
${svg(`
 ${STAGES.slice(1).map((_, i) => `<path class="dr" pathLength="1" style="--d:${.55 + i * .7}s;animation-duration:.5s" d="M${100 + i * 124} 140 H${168 + i * 124}" stroke="#34d399" stroke-opacity=".6" stroke-width="2"/>`).join('')}
 ${STAGES.map((_, i) => `
  <circle cx="${72 + i * 124}" cy="140" r="26" fill="#0f1624" stroke="rgba(255,255,255,.1)" stroke-width="2"/>
  <circle class="dr" pathLength="1" style="--d:${.1 + i * .7}s;animation-duration:.55s;animation-timing-function:linear" cx="${72 + i * 124}" cy="140" r="26" transform="rotate(-90 ${72 + i * 124} 140)" stroke="#34d399" stroke-width="2.5"/>
  <path class="dr" pathLength="1" style="--d:${.6 + i * .7}s;animation-duration:.3s" d="M${62 + i * 124} 140 l7 7 l13 -14" stroke="#34d399" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}`)}
${STAGES.map((s, i) => `<div class="ab a" style="${at(12 + i * 124, 178, { width: 120, 'text-align': 'center', 'font-size': '12.5px', 'font-weight': 600, '--d': (.2 + i * .7) + 's' })}">${s}</div>`).join('')}
<div class="card a mono" style="${at(28, 222, { width: 584, padding: '12px 14px', 'font-size': '11.8px', 'line-height': '24px', background: '#0a0f19', '--d': '.3s' })}">
 ${LOG.map(([c, r], i) => `<div class="ty" style="white-space:pre;display:flex;justify-content:space-between;--d:${1.3 + i * .7}s"><span style="color:#c9d2df">${c}</span><span class="ok">✓ ${r}</span></div>`).join('')}
 <div class="a" style="color:var(--gold);--d:4.2s">Deployed to production · no manual steps</div></div>`;

/* ---------- scene 7: cloud ---------- */
const pod = (x, y, d, col = '#7cb7ff') => `<i class="p" style="position:absolute;left:${x}px;top:${y}px;width:30px;height:30px;border-radius:8px;border:1.5px solid ${col};background:rgba(124,183,255,.12);--d:${d}s"></i>`;
const sRun = () => `
<div class="ab a" style="${at(22, 22, { width: 596, height: 356, border: '1.5px dashed rgba(242,192,120,.45)', 'border-radius': '16px', '--d': '.05s' })}"></div>
<div class="ab a" style="${at(40, 12, { padding: '0 8px', background: '#0b111c', color: 'var(--gold)', 'font-size': '12px', 'font-weight': 650, '--d': '.1s' })}">AWS · ap-south-1</div>
<div class="card a" style="${at(46, 112, { width: 150, padding: '12px', '--d': '.4s' })}">
 <svg width="34" height="26" viewBox="0 0 34 26" aria-hidden="true"><g fill="none" stroke="#7cb7ff" stroke-width="1.6"><rect x="1" y="13" width="10" height="10" rx="2"/><rect x="12" y="13" width="10" height="10" rx="2"/><rect x="23" y="13" width="10" height="10" rx="2"/><rect x="12" y="2" width="10" height="10" rx="2"/></g></svg>
 <div style="font-weight:650;font-size:12.5px;margin-top:6px">Docker image</div><div class="mono mut" style="font-size:11px">sales-api:1.4.0</div></div>
${svg(`<path class="dr" pathLength="1" style="--d:.9s" d="M196 160 H226" stroke="#7cb7ff" stroke-width="1.5"/>
 <path class="dr" pathLength="1" style="--d:2.2s" d="M450 125 H476 M450 195 H476 M450 265 H476" stroke="rgba(255,255,255,.3)" stroke-width="1.5"/>`)}
<div class="card a" style="${at(226, 62, { width: 224, height: 262, padding: '12px', '--d': '1s' })}">
 <div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:12.5px">Kubernetes · EKS</b><span class="chip fe">2 nodes</span></div>
 ${[0, 1].map(n => `<div style="position:absolute;left:12px;top:${46 + n * 92}px;width:198px;height:80px;border:1px solid var(--ln);border-radius:10px">
  <span class="mut" style="position:absolute;left:10px;top:6px;font-size:10.5px">node ${n + 1}</span>
  ${pod(12, 34, 1.4 + n * .2)}${pod(52, 34, 2.7 + n * .25)}</div>`).join('')}
 <div class="a" style="position:absolute;left:12px;bottom:12px;font-size:11.5px;--d:3.2s"><span class="ok">✓</span> Autoscaled from 2 to 4 pods</div></div>
${[['API Gateway', 'Edge'], ['Lambda', 'Stock watcher'], ['RDS', 'PostgreSQL']].map(([t, s], i) => `
<div class="card l" style="${at(476, 98 + i * 70, { width: 126, height: 54, padding: '8px 11px', '--d': (1.9 + i * .25) + 's' })}">
 <div style="font-weight:650;font-size:12px">${t}</div><div class="mut" style="font-size:11px">${s}</div></div>`).join('')}
<div class="ab a" style="${at(46, 336, { '--d': '3.6s', display: 'flex', gap: '10px', 'align-items': 'center', 'font-size': '12px' })}">
 <span class="mono chip ops">terraform apply</span><span class="mut">Every resource is code, reviewed like code</span></div>`;

/* ---------- scene 8: deliver ---------- */
const sDeliver = () => `
<div class="ab a" style="${at(226, 18, { width: 188, height: 366, 'border-radius': '30px', border: '6px solid #1d2738', background: '#0a0f19', overflow: 'hidden', '--d': '.05s' })}">
 <div style="padding:16px 14px">
  <div class="mut" style="display:flex;justify-content:space-between;font-size:10.5px"><span>7:30</span><span>●●●</span></div>
  <div style="font-size:11px;margin-top:58px" class="mut">Good evening</div>
  <div style="font-size:15px;font-weight:650">All stores today</div>
  <div style="margin-top:10px;padding:10px;border-radius:12px;background:var(--c2)">
   <div class="mut" style="font-size:10.5px">Sales</div><div style="font-size:21px;font-weight:700">₹1,42,600</div>
   <div style="display:flex;align-items:flex-end;gap:4px;height:44px;margin-top:6px">${BARS.map((h, i) => `<i class="gy" style="flex:1;height:${h}%;border-radius:3px 3px 0 0;transform-origin:50% 100%;background:${i === 6 ? 'var(--gold)' : 'rgba(242,192,120,.3)'};--d:${.5 + i * .07}s"></i>`).join('')}</div></div>
  ${['Store 1', 'Store 2', 'Store 3'].map((s, i) => `<div style="display:flex;justify-content:space-between;font-size:11.5px;margin-top:9px"><span>${s}</span><span class="mut">${['₹51,300', '₹48,250', '₹43,050'][i]}</span></div>`).join('')}
 </div>
 <div class="dn" style="position:absolute;left:8px;right:8px;top:30px;padding:8px 10px;border-radius:12px;background:#e9eef6;color:#0b111c;font-size:10.5px;line-height:1.35;box-shadow:0 8px 20px rgba(0,0,0,.4);--d:1.6s">
  <b>Low stock</b> · Basmati rice 5 kg, 4 left at Store 2</div>
</div>
<div class="card l" style="${at(30, 70, { width: 172, padding: '12px', '--d': '2.1s' })}">
 <span class="chip ops pulse">● Live</span><div style="font-weight:650;font-size:13px;margin-top:8px">v1.0 released</div><div class="mut" style="font-size:11.5px">Owners and managers</div>
 <div style="display:flex;margin-top:10px">${['#f2c078', '#7cb7ff', '#34d399', '#e08e5a'].map((c, i) => `<i class="p" style="width:26px;height:26px;border-radius:50%;background:${c};border:2px solid var(--c1);margin-left:${i ? -8 : 0}px;--d:${2.4 + i * .15}s"></i>`).join('')}</div></div>
<div class="card l" style="${at(30, 232, { width: 172, padding: '12px', '--d': '2.7s' })}">
 <div class="mut" style="font-size:11px">Watching</div><div style="font-size:12.5px;margin-top:2px">Errors, latency and alert delivery</div></div>
<div class="card a" style="${at(438, 92, { width: 176, padding: '12px 14px', 'border-radius': '16px 16px 16px 4px', 'font-size': '13px', '--d': '3.2s' })}">
 <div class="mut" style="font-size:11px;margin-bottom:4px">Customer feedback</div>"Can I compare this week with last week?"</div>
${svg(`<path class="dr" pathLength="1" style="--d:3.9s" d="M526 172 C526 220 526 232 526 262" stroke="#f2c078" stroke-width="1.5"/>`)}
<div class="card a" style="${at(438, 262, { width: 176, padding: '11px 14px', '--d': '4.3s' })}">
 <span class="chip be">SHOP-112</span><div style="font-size:12.5px;margin-top:6px;font-weight:600">Week-on-week view</div><div class="mut" style="font-size:11px">Added to the next sprint</div></div>`;

const SCENES = { ask: sAsk, plan: sPlan, design: sDesign, split: sSplit, build: sBuild, ship: sShip, run: sRun, deliver: sDeliver };

const HEADING = "From a customer's ask to a product in their hands";
const LEDE = 'I own the whole path: understanding the problem, planning the work, designing the system, building both ends, automating delivery and running it in production.';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const Base = typeof HTMLElement === "undefined" ? class {} : HTMLElement;
class DeliveryFlow extends Base {
  connectedCallback() {
    if (this._root) { this._start(); return; }
    const r = this._root = this.attachShadow({ mode: 'open' });
    this.copy = this.getAttribute('mode') === 'recruiter' ? RECRUITER : null;
    const head = this.getAttribute('heading') ?? this.copy?.heading ?? HEADING;
    const lede = this.getAttribute('lede') ?? this.copy?.lede ?? LEDE;
    r.innerHTML = `<style>${css}</style>
<section class="df" aria-label="How I work">
 ${head ? `<div class="head"><h2>${esc(head)}</h2>${lede ? `<p>${esc(lede)}</p>` : ''}</div>` : ''}
 <div class="body">
  <ol class="rail" role="tablist" aria-label="Stages">
   ${STEPS.map((s, i) => `<li><button role="tab" id="t${i}" aria-selected="false" tabindex="-1">${ico(ICONS[s.id])}<span>${s.name}</span><i class="bar"></i></button></li>`).join('')}
  </ol>
  <div class="panel">
   <div class="stage" aria-hidden="true"><div class="canvas">${STEPS.map(s => `<div class="sc" data-s="${s.id}">${SCENES[s.id]()}</div>`).join('')}</div></div>
   <div class="cap" role="tabpanel">
    <h3></h3><p></p><div class="tags"></div>
    <div class="ctl"><button class="pp" type="button" aria-label="Pause"></button></div>
   </div>
  </div>
 </div>
</section>`;
    this.$ = (q) => r.querySelector(q);
    this.tabs = [...r.querySelectorAll('.rail button')];
    this.scenes = [...r.querySelectorAll('.sc')];
    this.canvas = this.$('.canvas');
    this.stage = this.$('.stage');
    this.reduced = matchMedia('(prefers-reduced-motion: reduce)');
    this.i = -1; this.t = 0; this.visible = false;
    this.playing = !this.hasAttribute('no-autoplay') && !this.reduced.matches;

    this.tabs.forEach((b, i) => {
      b.addEventListener('click', () => { this.go(i); });
      b.addEventListener('keydown', (e) => {
        const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!k) return;
        e.preventDefault();
        const n = (i + k + STEPS.length) % STEPS.length;
        this.go(n); this.tabs[n].focus();
      });
    });
    this.$('.pp').addEventListener('click', () => this.setPlaying(!this.playing));
    this.ro = new ResizeObserver(() => { this.canvas.style.transform = `scale(${this.stage.clientWidth / 640})`; });
    this.ro.observe(this.stage);
    this.io = new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; this.sync(); }, { threshold: .35 });
    this.io.observe(this.stage);
    this.onVis = () => this.sync();
    document.addEventListener('visibilitychange', this.onVis);
    this.go(0);
    this.setPlaying(this.playing);
    this._start();
  }
  disconnectedCallback() { cancelAnimationFrame(this.raf); this.raf = 0; }
  _start() {
    if (this.raf) return;
    let last = performance.now();
    const tick = (now) => {
      const dt = now - last; last = now;
      if (this.running) {
        this.t += dt;
        const d = STEPS[this.i].dur;
        this.tabs[this.i].querySelector('.bar').style.transform = `scaleX(${Math.min(1, this.t / d)})`;
        if (this.t >= d) this.go((this.i + 1) % STEPS.length);
      }
      this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
  }
  get running() { return this.playing && this.visible && !document.hidden; }
  sync() {
    const run = this.running;
    this.canvas.classList.toggle('paused', !run);
    this.scenes.forEach(s => s.querySelectorAll('svg').forEach(v => { try { run ? v.unpauseAnimations() : v.pauseAnimations(); } catch { /* SVG animation API not supported */ } }));
  }
  setPlaying(p) {
    this.playing = p;
    const b = this.$('.pp');
    b.setAttribute('aria-label', p ? 'Pause' : 'Play');
    b.innerHTML = p ? '<svg viewBox="0 0 24 24"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>'
                    : '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
    this.sync();
  }
  go(n) {
    const s = STEPS[n];
    this.i = n; this.t = 0;
    this.tabs.forEach((b, k) => {
      b.setAttribute('aria-selected', k === n);
      b.tabIndex = k === n ? 0 : -1;
      b.classList.toggle('done', k < n);
      b.querySelector('.bar').style.transform = 'scaleX(0)';
    });
    this.scenes.forEach((el, k) => {
      if (k !== n) { el.classList.remove('on'); return; }
      el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
      el.querySelectorAll('svg').forEach(v => { try { v.setCurrentTime(0); } catch { /* SVG animation API not supported */ } });
    });
    const c = this.copy?.steps[s.id] ?? s;
    this.$('.cap h3').textContent = c.title;
    this.$('.cap p').textContent = c.text;
    this.$('.tags').innerHTML = c.tags.map(t => `<span>${esc(t)}</span>`).join('');
    const tab = this.tabs[n], rail = tab.closest('ol');
    if (rail.scrollWidth > rail.clientWidth) rail.scrollTo({ left: tab.parentElement.offsetLeft - 8, behavior: this.reduced.matches ? 'auto' : 'smooth' });
    this.sync();
  }
}

if (typeof window !== 'undefined' && !customElements.get('delivery-flow')) customElements.define('delivery-flow', DeliveryFlow);

export { STEPS, SCENES };
