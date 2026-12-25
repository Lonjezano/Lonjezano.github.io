// Writes index.html, work/*.html and sitemap.xml from content.mjs and demos.mjs.
// Run with: npm run site   (Node only, nothing to install)
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import {
  me,
  cases,
  order,
  pitch,
  beforeAfter,
  shortNames,
  need,
  how,
  more,
  jobs,
  bio,
  topics,
  forWhom,
  skills,
} from './content.mjs';
import { demos } from './demos.mjs';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const SITE = 'https://lonjezano.github.io/';
const ADMISSIONS = cases.admissions.link;

// A changed file gets a new address, so visitors never see an old copy.
const asset = (file) => {
  const hash = createHash('sha1')
    .update(fs.readFileSync(`${ROOT}assets/${file}`))
    .digest('hex');
  return `assets/${file}?v=${hash.slice(0, 8)}`;
};
const attr = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
let ids = 0;
const demo = (name) => demos[name].replaceAll('-ID', `-${++ids}`);
const options = (list) => list.map((text) => `<option>${text}</option>`).join('');

/* ---------- shared parts ---------- */

const header = (home) => `
<header class="w top">
  <a class="me" href="${home || '#main'}"><img src="${home ? '../' : ''}assets/img/logo.svg" width="36" height="36" alt="">${me.name}</a>
  <nav aria-label="Main">
    <ul>
      <li><a href="${home}#work">Work</a></li>
      <li><a href="${home}#how">How I work</a></li>
      <li><a href="${home}#about">About</a></li>
      <li><a href="#contact">Write to me</a></li>
    </ul>
  </nav>
</header>`;

const footer = `
<footer class="fin" id="contact">
  <div class="w">
    <h2>What is stuck?</h2>
    <form class="cmp" data-compose action="mailto:${me.email}" method="post" enctype="text/plain">
      <p>Hello Lonjezo, I would like to talk about <label><span class="sr">What you need</span><select name="t">${options(topics)}</select></label> for <label><span class="sr">Who it is for</span><select name="w">${options(forWhom)}</select></label>.</p>
      <button type="submit">Write the email</button>
      <span class="cmp-n">Opens your email app, addressed to ${me.email}</span>
    </form>
    <ul class="el">
      <li><a href="mailto:${me.email}">${me.email}</a></li>
      <li><a href="${me.li}">LinkedIn</a></li>
      <li><a href="${me.gh}">GitHub</a></li>
    </ul>
  </div>
</footer>`;

// Joins a project's title on one page to its heading on the next, where the browser supports it.
const transitions = `
(() => {
  const project = (url) => (/\\/work\\/(\\w+)/.exec(url || '') || [])[1];
  const title = (id) => id && document.querySelector('[data-t="' + id + '"]');
  const name = (el, transition) => {
    const heading = document.querySelector('[data-case] h1');
    if (heading) heading.style.viewTransitionName = 'none';
    el.style.viewTransitionName = 'ttl';
    transition.finished.catch(() => {}).then(() => {
      el.style.viewTransitionName = '';
      if (heading) heading.style.viewTransitionName = '';
    });
  };
  addEventListener('pageswap', (e) => {
    const el = e.viewTransition && e.activation && title(project(e.activation.entry.url));
    if (el) name(el, e.viewTransition);
  });
  addEventListener('pagereveal', (e) => {
    const from = e.viewTransition && self.navigation && navigation.activation && navigation.activation.from;
    const el = from && !document.querySelector('[data-case]') && title(project(from.url));
    if (el) name(el, e.viewTransition);
  });
})();`;

const page = ({ path, base, title, description, body, data, home }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="google-site-verification" content="XMXabySyaIy33_clDTHJVScO_gy1zyclNpB5OYCJHXA">
<title>${title}</title>
<meta name="author" content="${me.name}">
<meta name="description" content="${attr(description)}">
<meta name="theme-color" content="#17233A">
<link rel="canonical" href="${SITE}${path}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${me.name}">
<meta property="og:title" content="${attr(title)}">
<meta property="og:description" content="${attr(description)}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${SITE}${asset('img/share.jpg')}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="From first idea to everyday use. ${me.name}, systems developer.">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" sizes="64x64" href="${base}${asset('img/icon-64.png')}">
<link rel="icon" type="image/svg+xml" href="${base}${asset('img/logo.svg')}">
<link rel="apple-touch-icon" href="${base}${asset('img/icon-180.png')}">
<link rel="preload" href="${base}assets/fonts/mona-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${base}assets/fonts/stix-two-text.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}${asset('site.css')}">
<script>${transitions}
</script>
<script type="application/ld+json">${JSON.stringify(data)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<main id="main"${home ? ' data-home' : ''}>
${body}
</main>
${footer}
<script src="${base}${asset('site.js')}"></script>
</body>
</html>
`;

/* ---------- homepage ---------- */

// One note per request in the queue: text, background, ink, horizontal shift, vertical shift, tilt.
const notes = [
  ['Toner form, page 2 of 3', '#fff', 'var(--ink)', '-13%', '-34px', '-7deg'],
  ['RE: RE: RE: any update?', 'var(--field-2)', '#fff', '8%', '-14px', '5deg'],
  ['quote_final_v3 (2).pdf', 'var(--line)', 'var(--ink)', '-19%', '6px', '-4deg'],
  ['3 missed calls from finance', 'var(--glow)', 'var(--ink)', '7%', '4px', '5deg'],
];
const heroQueue = () => {
  let open = 0;
  let close = 0;
  return demo('queue')
    .replace(/<li /g, () => {
      const [, bg, ink, x, y, tilt] = notes[open];
      return `<li style="--bg:${bg};--fg:${ink};--x:${x};--yy:${y};--r:${tilt};--i:${open++}" `;
    })
    .replace(/<\/li>/g, () => `<span class="o" aria-hidden="true">${notes[close++][0]}</span></li>`);
};

const skins = {
  documents: '--c:var(--sand);--c2:var(--line)',
  sso: '--c:var(--accent);--t:#fff;--m:#fff;--a:#fff;--n:var(--base);--c2:var(--accent-2);--k:#fff',
  grants: '--c:#fff;--n:var(--sand);--c2:var(--tint)',
  verification: '--c:var(--field);--t:#fff;--m:var(--line);--a:var(--glow);--n:var(--base);--c2:var(--field-2);--k:#fff',
};
const url = (id) => `work/${id}.html`;
const pair = (id) => `
<p class="be"><span class="lb">Before</span>${beforeAfter[id][0]}</p>
<p class="af"><span class="lb">After</span>${beforeAfter[id][1]}</p>`;
const read = (id, cls) =>
  `<a${cls ? ` class="${cls}"` : ''} href="${url(id)}" aria-label="Read the case: ${pitch[id].t}">Read the case</a>`;
const heading = (id) => `<h3><a href="${url(id)}" data-t="${id}">${pitch[id].t}</a></h3>`;
const admissionsImage = (sizes, alt, extra = '') =>
  `<img${extra} src="assets/img/admissions-1100.webp" srcset="assets/img/admissions-640.webp 640w, assets/img/admissions-1100.webp 1100w" sizes="${sizes}" width="1100" height="688" alt="${alt}">`;

const panel = (id, flip) => `
<article class="pa${flip ? ' r' : ''}" style="${skins[id]}">
  <div class="tx">
    ${heading(id)}${pair(id)}
    <p class="meta">${cases[id].role}, ${cases[id].years}</p>
    ${read(id, 'go')}
  </div>
  <div class="ex">${demo(pitch[id].demo)}
    <p class="cap">A small demonstration with made-up data.</p>
  </div>
</article>`;

const site = (link, image, alt, title, text) => `
<a href="${link}">
  <figure><img src="assets/img/${image}-640.webp" width="640" height="400" alt="${alt}" loading="lazy"></figure>
  <h3>${title}</h3>
  <p>${text}</p>
</a>`;

const homepage = () => `
<div class="hero">${header('')}
  <div class="w">
    <h1>From first idea to everyday use.</h1>
    <div class="hg">
      <div>
        <p class="ld">I am Lonjezo Chingayipe, a systems developer. I build the systems that replace the forms, the email threads and the spreadsheet nobody trusts.</p>
        <div class="act"><a class="btn k" href="#contact">Tell me what is stuck</a><a href="#work">See the work</a></div>
        <a class="pf" href="${ADMISSIONS}">
          ${admissionsImage('(max-width: 620px) 92vw, 300px', '')}
          <span><b>Online admissions, live now</b>A university takes its applications here. I rebuilt the system in 2026.<u>Open the site</u></span>
        </a>
      </div>
      <div class="stg">
        <script>if (!matchMedia('(prefers-reduced-motion:reduce)').matches) document.currentScript.parentNode.classList.add('ms0');</script>
        <div class="sw" role="group" aria-label="Show the work before or after"><button type="button" aria-pressed="false">Before</button><button type="button" aria-pressed="true">After</button></div>
        ${heroQueue()}
        <p class="cap">Try it. This is a small demonstration of an approval queue I designed, with made-up requests.</p>
      </div>
    </div>
  </div>
</div>

<section class="w">
  <h2 class="hd">What people need me for</h2>
  <ul class="need">${need
    .map(
      ([title, text, ids]) => `
    <li><h3>${title}</h3><div><p>${text}</p><p class="lk">${ids.map((id) => `<a href="${url(id)}">${shortNames[id]}</a>`).join('')}</p></div></li>`,
    )
    .join('')}
  </ul>
</section>

<div class="w sec" id="work">
  <article class="lead">
    ${heading('admissions')}
    <div>${pair('admissions')}
      <div class="act2"><a class="btn" href="${ADMISSIONS}">Visit the live site</a>${read('admissions')}</div>
    </div>
  </article>
  <div class="show">
    <a class="dev" href="${ADMISSIONS}" aria-label="Visit the online admissions site">
      ${admissionsImage('(max-width: 960px) 85vw, 620px', 'The online admissions site on a laptop', ' class="wd" loading="lazy"')}
      <img class="ph" src="assets/img/admissions-phone-420.webp" width="420" height="909" alt="The online admissions site on a phone" loading="lazy">
    </a>
    <div>${demo('offer')}
      <p class="cap">A small demonstration with simplified steps and made-up data.</p>
    </div>
  </div>
  <article class="lead two">
    ${heading('finance')}
    <div>${pair('finance')}
      ${read('finance', 'btn')}
    </div>
  </article>
  ${panel('documents')}${panel('sso', true)}${panel('grants')}${panel('verification', true)}
</div>

<section class="w">
  <h2 class="hd">More you can open now</h2>
  <div class="live">
    ${site(cases.rdc.link, 'conference', 'Homepage of the research conference site', 'Research conference', pitch.rdc.s)}
    ${site(cases.verification.link, 'certificate-check', 'Homepage of the certificate check', 'Certificate check', pitch.verification.s)}
    ${site('https://adolescentwellbeingmalawi.org/', 'adolescent-health', 'Homepage of Adolescent Health and Wellbeing Malawi', 'Adolescent health', 'The public site of a global health research project funded by NIHR, designed in Figma and built on WordPress.')}
  </div>
</section>

<section class="w" id="how">
  <h2 class="hd">How a project with me goes</h2>
  <ol class="how">${how.map(([title, text]) => `<li><h3>${title}</h3><p>${text}</p></li>`).join('')}</ol>
</section>

<section class="w">
  <h2 class="hd">Also built</h2>
  <ul class="al">${more.map(([name, when, text]) => `<li><b>${name}</b><span>${text}</span><span class="meta">${when}</span></li>`).join('')}</ul>
</section>

<section class="w">
  <h2 class="hd">What I work with</h2>
  <dl class="sk">${skills.map(([name, text]) => `<div><dt>${name}</dt><dd>${text}</dd></div>`).join('')}</dl>
</section>

<section class="w" id="about">
  <div class="ab">
    <div class="bio"><h2 class="hd">About me</h2>${bio.map((text) => `<p>${text}</p>`).join('')}</div>
    <div>${[...jobs, ['2016 to 2021', 'BSc in Information and Communication Technology', 'Mzuzu University']]
      .map(
        ([when, title, where, text]) =>
          `<div class="job"><p class="meta">${when}</p><div><h3>${title}</h3><p>${where}</p>${text ? `<p class="jd">${text}</p>` : ''}</div></div>`,
      )
      .join('')}</div>
  </div>
</section>`;

/* ---------- case pages ---------- */

const casePage = (id) => {
  const c = cases[id];
  const p = pitch[id];
  const next = order[(order.indexOf(id) + 1) % order.length];
  const fact = (name, value) => (value ? `<dt>${name}</dt><dd>${value}</dd>` : '');
  return `
<article data-case="${id}">
  <div class="fh">${header('../index.html')}
    <div class="w">
      <a class="bk" href="../index.html#work">All work</a>
      <h1>${p.t}</h1>
      <p class="st">${p.s}</p>
      ${c.link ? `<p class="vis"><a class="btn k" href="${c.link}">Visit the live site</a></p>` : ''}
    </div>
  </div>
  ${p.demo ? `<div class="fd"><div class="w">${demo(p.demo)}<p class="cap">A small demonstration with made-up data.</p></div></div>` : ''}
  <div class="w fb">
    <div>
      <h2>The situation</h2>
      <p>${c.context}</p>
      <h2>What I did</h2>
      <p>${c.part}</p>
      <h2>Decisions that mattered</h2>
      ${c.decisions.map(([title, text]) => `<div class="dec"><h3>${title}</h3><p>${text}</p></div>`).join('')}
      <h2>Where it stands</h2>
      <p>${c.result}</p>
      <div class="fit"><p>${p.fit}</p><a class="btn" href="#contact">Write to me about it</a></div>
    </div>
    <dl class="nt">
      ${fact('System', c.internal ? `${c.name}, for a university` : `${c.name}, ${me.org}`)}
      ${fact('My role', c.role)}
      ${fact('Who did what', c.team)}
      ${fact('Period', c.years)}
      ${fact('Status', c.status)}
      ${fact('Address', c.link && `<a href="${c.link}">${c.linkText}</a>`)}
      ${fact('Built with', c.stack.join(', '))}
      ${fact('About this page', c.internal && 'This is an internal system, so I describe the approach and leave out the details.')}
    </dl>
  </div>
  <p class="w nx">Next case<a href="${next}.html" data-t="${next}">${pitch[next].t}</a></p>
</article>`;
};

/* ---------- write everything ---------- */

const person = {
  '@type': 'Person',
  name: me.name,
  url: SITE,
  jobTitle: me.title,
  email: `mailto:${me.email}`,
  worksFor: { '@type': 'CollegeOrUniversity', name: me.org },
  address: { '@type': 'PostalAddress', addressLocality: 'Blantyre', addressCountry: 'MW' },
  sameAs: [me.li, me.gh],
};

fs.mkdirSync(`${ROOT}work`, { recursive: true });
fs.writeFileSync(
  `${ROOT}index.html`,
  page({
    path: '',
    base: '',
    home: true,
    title: `${me.name}, ${me.title}`,
    description:
      'I build the systems that replace the forms, the email threads and the spreadsheet nobody trusts. Approvals, records and sign-in. Based in Blantyre, Malawi.',
    body: homepage(),
    data: { '@context': 'https://schema.org', ...person },
  }),
);
for (const id of order) {
  fs.writeFileSync(
    `${ROOT}work/${id}.html`,
    page({
      path: url(id),
      base: '../',
      title: `${pitch[id].t} | ${me.name}`,
      description: pitch[id].s,
      body: casePage(id),
      data: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: pitch[id].t,
        description: pitch[id].s,
        url: SITE + url(id),
        author: person,
      },
    }),
  );
}
fs.writeFileSync(
  `${ROOT}sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['', ...order.map(url)].map((path) => `  <url><loc>${SITE}${path}</loc></url>`).join('\n')}
</urlset>
`,
);
console.log(`Wrote index.html, ${order.length} case pages and sitemap.xml`);
