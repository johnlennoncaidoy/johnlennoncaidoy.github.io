/* =====================================================================
   scripts/static-fallback.js  —  THE SITE WITHOUT JAVASCRIPT
   =====================================================================
   React draws the portfolio with JavaScript. Some visitors (and some
   search engines, link previews and company security filters) don't run
   JavaScript, so they used to see almost nothing.

   This small Vite plugin runs at BUILD time. It reads the same
   src/data/content.js the React site uses and writes the core content
   as plain HTML into index.html:
     - inside <noscript>  → the readable page for no-JavaScript visitors
     - a JSON-LD block    → structured "Person" data for search engines
   One source of truth: edit content.js and both update on the next build.
   ===================================================================== */

import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

// Make text safe to put inside HTML
const esc = (text = "") =>
  String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const list = (items) => `<ul>${items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>`;

// Builds the <noscript> page from content.js
function fallbackHtml(c) {
  const { PROFILE, ACHIEVEMENTS, CASE_STUDIES, PROJECTS, SKILL_GROUPS, EXPERIENCE, CONTACT } = c;
  const contact = CONTACT.links
    .filter((link) => link.type !== "chat" && link.value)
    .map((link) => {
      if (link.type === "email") return `<li>${esc(link.label)}: <a href="mailto:${esc(link.value)}">${esc(link.value)}</a></li>`;
      if (link.type === "file") return `<li><a href="./${esc(link.value)}" download>${esc(link.text || link.label)}</a></li>`;
      return `<li>${esc(link.label)}: <a href="${esc(link.value)}">${esc(link.text || link.value)}</a></li>`;
    })
    .join("");

  return `
<div class="nojs">
  <header>
    <h1>${esc(PROFILE.fullName)}</h1>
    <p class="lead">${esc(PROFILE.positioning)}</p>
    <p>${esc(PROFILE.headline)}</p>
    <ul class="links">${contact}</ul>
  </header>
  <main>
    <section><h2>Key achievements</h2>
      <ul>${ACHIEVEMENTS.map((a) => `<li><strong>${esc(a.value)}</strong> ${esc(a.label)} (${esc(a.source)})</li>`).join("")}</ul>
    </section>
    <section><h2>Case studies</h2>
      ${CASE_STUDIES.map((s) => `<article><h3>${esc(s.title)}</h3><p class="meta">${esc(s.context)}</p>
        <dl><dt>Situation</dt><dd>${esc(s.situation)}</dd><dt>Action</dt><dd>${esc(s.action)}</dd>
        <dt>Result</dt><dd>${esc(s.result)}</dd><dt>Tools</dt><dd>${esc(s.tools.join(", "))}</dd></dl></article>`).join("")}
    </section>
    <section><h2>Projects</h2>
      ${PROJECTS.map((p) => `<article><h3>${esc(p.title)}</h3><p class="meta">${esc(p.owner)}</p><p>${esc(p.description)}</p>
        ${p.link ? `<p><a href="${esc(p.link)}">View project</a></p>` : ""}</article>`).join("")}
    </section>
    <section><h2>Skills</h2>
      ${SKILL_GROUPS.map((g) => `<h3>${esc(g.title)}</h3>${list(g.items)}`).join("")}
    </section>
    <section><h2>Experience</h2>
      ${EXPERIENCE.map((job) => `<article><h3>${esc(job.role)}, ${esc(job.company)}</h3><p class="meta">${esc(job.period)}</p>
        ${job.note ? `<p>${esc(job.note)}</p>` : ""}${list((job.highlights || []).map((h) => `${h.title}: ${h.text}`))}</article>`).join("")}
    </section>
  </main>
  <footer><p>&copy; ${esc(PROFILE.fullName)}</p></footer>
</div>
<style>
  body{background:#16181d;color:#e8eaed;margin:0}
  .nojs{max-width:760px;margin:0 auto;padding:48px 24px;font:16px/1.65 system-ui,-apple-system,"Segoe UI",sans-serif}
  .nojs h1{font:400 44px/1.1 Georgia,serif;margin:0 0 12px}
  .nojs h2{font:400 28px/1.2 Georgia,serif;margin:48px 0 12px;border-top:1px solid #333842;padding-top:24px}
  .nojs h3{font-size:18px;margin:24px 0 4px}
  .nojs .lead{font-size:20px;font-weight:600;margin:0 0 8px}
  .nojs .meta{color:#a9aeb6;margin:0 0 8px;font-size:14px}
  .nojs dt{font-weight:600;margin-top:8px}.nojs dd{margin:0;color:#c9ccd1}
  .nojs a{color:#4fd1c5}.nojs a:focus-visible{outline:2px solid #4fd1c5;outline-offset:3px}
  .nojs .links{padding:0;list-style:none;display:flex;flex-wrap:wrap;gap:8px 20px}
</style>`;
}

// Structured data so search engines understand who the page is about
function jsonLd(c, siteUrl) {
  const { PROFILE, SKILL_GROUPS, EXPERIENCE } = c;
  const current = EXPERIENCE.find((job) => job.current);
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.fullName,
    alternateName: PROFILE.name,
    jobTitle: PROFILE.title,
    description: PROFILE.positioning,
    url: siteUrl,
    image: siteUrl + PROFILE.photo,
    email: "mailto:" + PROFILE.email,
    address: { "@type": "PostalAddress", addressLocality: "Manila", addressCountry: "PH" },
    sameAs: [PROFILE.linkedinUrl, PROFILE.githubUrl],
    knowsAbout: SKILL_GROUPS.filter((g) => !g.exploring).flatMap((g) => g.items).slice(0, 25),
    ...(current ? { worksFor: { "@type": "Organization", name: current.company } } : {}),
  };
  // "<" is escaped so the JSON can't close the <script> tag early
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
}

export function staticFallback({ siteUrl }) {
  return {
    name: "static-fallback",
    async transformIndexHtml(html, ctx) {
      // Only the portfolio page (not inbox.html)
      if (!ctx.filename.endsWith("index.html")) return html;
      // Fresh copy of content.js on every build / dev reload
      const file = pathToFileURL(resolve(process.cwd(), "src/data/content.js")).href;
      const content = await import(`${file}?t=${Date.now()}`);
      return html
        .replace("<!--STATIC-FALLBACK-->", fallbackHtml(content))
        .replace("<!--JSON-LD-->", jsonLd(content, siteUrl));
    },
  };
}
