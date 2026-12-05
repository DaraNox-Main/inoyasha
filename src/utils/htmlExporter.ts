import { ArtistProfileData, IconKey } from '../types/profile';

function esc(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function symbolDefs(): string {
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<symbol id="sp" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M7 9.5c3.5-1 7-.7 10 1M7.8 12.6c3-.8 5.8-.5 8.4.9M8.6 15.4c2.4-.6 4.5-.3 6.5.8"/></symbol>
<symbol id="yt" viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="3.5"/><path d="M10.2 9.3v5.4l4.6-2.7z" fill="currentColor"/></symbol>
<symbol id="fb" viewBox="0 0 24 24"><path d="M14 8.5h2V5.5h-2.4C11.2 5.5 10 7 10 9v1.5H8v3h2V19h3v-5.5h2.3l.4-3H13V9.3c0-.5.3-.8 1-.8z" fill="currentColor" stroke="none"/></symbol>
<symbol id="sc" viewBox="0 0 24 24"><path d="M3 15v2M5.8 13v4M8.6 11.5V17M11.4 9.5V17h7.1a3 3 0 0 0 .3-6 5.3 5.3 0 0 0-7.4-1.5"/></symbol>
<symbol id="am" viewBox="0 0 24 24"><path d="M9 17.5v-11l10-2v11"/><circle cx="7" cy="17.5" r="2.2"/><circle cx="17" cy="15.5" r="2.2"/></symbol>
<symbol id="ml" viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="m4 8 8 5.5L20 8"/></symbol>
<symbol id="us" viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.5"/><path d="M5 19.5c1-3.6 4-5 7-5s6 1.4 7 5"/></symbol>
<symbol id="gr" viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></symbol>
<symbol id="fr" viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="14" rx="1.5"/><path d="m4 17 5-5 4 4 3-3 4 4"/></symbol>
<symbol id="ig" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1" fill="currentColor" stroke="none"/></symbol>
<symbol id="tt" viewBox="0 0 24 24"><path d="M14 4v10.5a3.5 3.5 0 1 1-2.5-3.35V8a6.5 6.5 0 1 0 5.5 6.4V9.2a7 7 0 0 0 3.5 1V7.2A4.5 4.5 0 0 1 17 4h-3z"/></symbol>
<symbol id="gl" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18"/></symbol>
</svg>`;
}

function renderIcon(icon: IconKey): string {
  return `<svg class="ic"><use href="#${esc(icon)}"/></svg>`;
}

function formatExhibitDescription(desc: string): string {
  if (!desc.trim()) return '';
  return desc
    .split('\n')
    .map((line) => {
      const trimmed = line.trim();
      if (!trimmed) return '';
      if (/^\d+\.\s+/.test(trimmed)) {
        return `<h4 class="exh-sub">${esc(trimmed)}</h4>`;
      }
      if (trimmed.startsWith('•')) {
        const content = trimmed.replace(/^•\s*/, '');
        const colonIdx = content.indexOf(':');
        if (colonIdx > 0 && colonIdx < 40) {
          const lead = content.slice(0, colonIdx + 1);
          const rest = content.slice(colonIdx + 1);
          return `<div class="exh-bul"><span>•</span><p><b>${esc(lead)}</b>${esc(rest)}</p></div>`;
        }
        return `<div class="exh-bul"><span>•</span><p>${esc(content)}</p></div>`;
      }
      return `<p>${esc(trimmed)}</p>`;
    })
    .filter(Boolean)
    .join('\n');
}

export function generateStandaloneHtml(data: ArtistProfileData): string {
  const themeAttr = data.theme === 'auto' ? '' : ` data-theme="${esc(data.theme)}"`;
  const artCss = data.home.artworkUrl.replace(/"/g, '\\"');

  const socialHtml = data.socialLinks
    .map(
      (s) =>
        `<a href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="${esc(s.label)}">${renderIcon(s.icon)}</a>`
    )
    .join('');

  const homePillsHtml = data.home.pills
    .map((p) => `<a class="pill" href="#${esc(p.target)}"><b>${renderIcon(p.icon)}</b><span>${esc(p.label)}</span></a>`)
    .join('\n');

  const musicPillsHtml = data.socialLinks
    .map(
      (s) =>
        `<a class="pill" style="--c:${esc(s.color)};--bc:#fff" href="${esc(s.url)}" target="_blank" rel="noopener"><b>${renderIcon(s.icon)}</b><span>${esc(s.label)}<small>${esc(s.subtitle)}</small></span></a>`
    )
    .join('\n');

  const contactPillsHtml = data.contact.links
    .map(
      (s) =>
        `<a class="pill" style="--c:${esc(s.color)};--bc:${s.color.toLowerCase() === '#e8c47c' ? '#1d0b06' : '#fff'}" href="${esc(s.url)}"${s.url.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}><b>${renderIcon(s.icon)}</b><span>${esc(s.label)}<small>${esc(s.subtitle)}</small></span></a>`
    )
    .join('\n');

  const projectsHtml = data.projects.items
    .map((proj) => {
      const chips = proj.chips.length
        ? `<div class="chips">${proj.chips.map((c) => `<span>${esc(c)}</span>`).join('')}</div>`
        : '';
      const subs = proj.subProjects
        .map((sub) => {
          const badge = sub.tag ? ` <span class="tag">${esc(sub.tag)}</span>` : '';
          const paras = sub.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('');
          const bullets = sub.bullets.length
            ? `<ul>${sub.bullets
                .map((b) => `<li>${b.lead ? `<b>${esc(b.lead)}</b> ` : ''}${esc(b.text)}</li>`)
                .join('')}</ul>`
            : '';
          const note =
            sub.noteTag || sub.noteText
              ? `<p>${sub.noteTag ? `<span class="tag" style="margin:0">${esc(sub.noteTag)}</span> ` : ''}${esc(sub.noteText || '')}</p>`
              : '';
          return `<details${sub.defaultOpen ? ' open' : ''}><summary>${esc(sub.title)}${badge}</summary>${paras}${bullets}${note}</details>`;
        })
        .join('\n');
      return `<article class="proj"><h3>${esc(proj.title)}</h3><p>${esc(proj.description)}</p>${chips}${subs}</article>`;
    })
    .join('\n');

  const exhibitsCardsHtml = data.gallery.exhibits
    .map(
      (exhibit, idx) =>
        `<article class="exh-slot"><button type="button" class="exh-card" data-exh="${idx}" aria-label="Mở lệnh bài ${idx + 1}: ${esc(exhibit.title)}"><div class="exh-top"><svg viewBox="0 0 220 94" aria-hidden="true"><path d="M110 3 L123 14 Q142 15 154 27 Q175 26 186 40 Q207 43 210 56 Q211 69 194 72 L192 94 L28 94 L26 72 Q9 69 10 56 Q13 43 34 40 Q45 26 66 27 Q78 15 97 14 Z" fill="#0c221f" stroke="#e8c47c" stroke-width="2.4" stroke-linejoin="round"/><path d="M110 10 L120 19 Q138 20 148 31 Q168 31 177 43 Q197 46 200 56 Q200 64 186 66 L186 94 L34 94 L34 66 Q20 64 20 56 Q23 46 43 43 Q52 31 72 31 Q82 20 100 19 Z" fill="#6f1106" fill-opacity=".82" stroke="#e8c47c" stroke-width="1.2" stroke-opacity=".85"/><path d="M110 13 Q116 20 110 27 Q104 20 110 13 Z" fill="#e8c47c"/><path d="M38 58 Q25 58 25 50 Q25 43 35 44 Q43 44 43 52 Q43 56 38 56 M182 58 Q195 58 195 50 Q195 43 185 44 Q177 44 177 52 Q177 56 182 56" fill="none" stroke="#e8c47c" stroke-width="1.6" stroke-linecap="round"/><path d="M46 66 Q76 58 110 62 Q144 58 174 66 L168 82 Q142 74 110 89 Q78 74 52 82 Z" fill="#091c1a" stroke="#e8c47c" stroke-width="1.5" stroke-linejoin="round"/><rect x="26" y="72" width="16" height="22" fill="#091c1a" stroke="#e8c47c" stroke-width="1.4"/><rect x="178" y="72" width="16" height="22" fill="#091c1a" stroke="#e8c47c" stroke-width="1.4"/></svg><span class="exh-seal">${idx + 1}</span></div><div class="exh-mid"><h3>${esc(exhibit.title)}</h3></div><div class="exh-bot"><svg viewBox="0 0 220 62" aria-hidden="true"><rect x="26" y="0" width="16" height="14" fill="#091c1a" stroke="#e8c47c" stroke-width="1.4"/><rect x="178" y="0" width="16" height="14" fill="#091c1a" stroke="#e8c47c" stroke-width="1.4"/><rect x="42" y="0" width="136" height="22" fill="#0c221f"/><path d="M26 11 Q9 14 10 26 Q11 36 30 37 Q42 48 66 47 Q86 55 110 60 Q134 55 154 47 Q178 48 190 37 Q209 36 210 26 Q211 14 194 11 L178 14 L178 24 Q158 34 110 38 Q62 34 42 24 L42 14 Z" fill="#0c221f" stroke="#e8c47c" stroke-width="2.4" stroke-linejoin="round"/><path d="M36 22 Q20 22 20 28 Q20 33 34 33 Q47 42 69 41 Q89 49 110 53 Q131 49 151 41 Q173 42 186 33 Q200 33 200 28 Q200 22 184 22" fill="#6f1106" fill-opacity=".6" stroke="#e8c47c" stroke-width="1.2" stroke-linecap="round"/></svg></div></button></article>`
    )
    .join('\n');

  const exhibitsGridHtml = data.gallery.exhibits.length
    ? `<div class="exh-grid">${exhibitsCardsHtml}</div>`
    : '';

  const exhibitsModalsHtml = data.gallery.exhibits
    .map((exhibit, idx) => {
      const total = exhibit.media.length;
      const slidesHtml = exhibit.media
        .map((m, sIdx) => {
          const mediaEl =
            m.type === 'video'
              ? `<video src="${esc(m.url)}" controls playsinline preload="metadata"></video>`
              : `<img src="${esc(m.url)}" alt="${esc(m.caption || exhibit.title)}" loading="lazy">`;
          return `<div class="exh-slide" data-cap="${esc(m.caption || exhibit.title)}"${sIdx === 0 ? '' : ' hidden'}>${mediaEl}</div>`;
        })
        .join('');
      const thumbsHtml =
        total > 1
          ? `<div class="exh-thumbs">${exhibit.media
              .map((m, sIdx) => {
                const thumbInner =
                  m.type === 'video'
                    ? `<video src="${esc(m.url)}" muted playsinline preload="metadata"></video><span class="exh-play">▶</span>`
                    : `<img src="${esc(m.url)}" alt="${esc(m.caption || `Ảnh ${sIdx + 1}`)}">`;
                return `<button type="button" class="exh-thumb${sIdx === 0 ? ' on' : ''}" data-idx="${sIdx}" aria-label="${esc(m.caption || `Mục ${sIdx + 1}`)}">${thumbInner}</button>`;
              })
              .join('')}</div>`
          : '';
      const navBtns =
        total > 1
          ? `<button type="button" class="exh-nav prev" aria-label="Ảnh trước">‹</button><button type="button" class="exh-nav next" aria-label="Ảnh tiếp theo">›</button>`
          : '';
      const frameHtml = total
        ? `<div class="exh-frame"><div class="exh-stage">${slidesHtml}${navBtns}</div><div class="exh-meta"><span class="exh-cap">${esc(exhibit.media[0]?.caption || exhibit.title)}</span>${total > 1 ? '<span class="exh-hint">Lướt hoặc chọn ảnh bên dưới</span>' : ''}</div>${thumbsHtml}</div>`
        : '';
      const descHtml = exhibit.description
        ? `<div class="exh-desc">${formatExhibitDescription(exhibit.description)}</div>`
        : '';
      return `<div class="exh-modal" data-exh-modal="${idx}" hidden><div class="exh-modal-inner"><article class="proj exh" data-idx="0" data-total="${total}"><div class="exh-head"><div class="exh-head-l"><span class="exh-seal">${idx + 1}</span><h3>${esc(exhibit.title)}</h3></div><div class="exh-head-r">${total ? `<span class="exh-count">1 / ${total}</span>` : ''}<button type="button" class="exh-close" aria-label="Đóng thẻ">✕</button></div></div>${frameHtml}${descHtml}</article></div></div>`;
    })
    .join('\n');

  const groupsHtml = data.gallery.groups
    .map((grp) => {
      const cases = grp.cases
        .map((c) => {
          const slotsHtml = c.slots
            .map((slot) => {
              const cls = slot.size !== 'normal' ? ` ${slot.size}` : '';
              if (slot.imageUrl) {
                return `<div class="slot${cls}"><img src="${esc(slot.imageUrl)}" alt="${esc(slot.caption || c.title || grp.title)}" loading="lazy"></div>`;
              }
              return `<div class="slot${cls}"><i><b>+</b>Chờ ảnh</i></div>`;
            })
            .join('');
          const gridCls = c.layout === 'bento' ? 'bento' : 'shelf';
          const heading = c.title ? `<h4>${esc(c.title)}</h4>` : '';
          return `<div class="case">${heading}<div class="${gridCls}">${slotsHtml}</div></div>`;
        })
        .join('');
      return `<h3 class="gh">${esc(grp.title)}</h3>${cases}`;
    })
    .join('\n');

  const galleryHtml = [exhibitsGridHtml, groupsHtml, exhibitsModalsHtml].filter(Boolean).join('\n');

  return `<!DOCTYPE html>
<html lang="vi"${themeAttr}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(data.home.fullName)} – ${esc(data.home.stageName)}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600&family=Chakra+Petch:wght@500;600;700&family=Shippori+Mincho:wght@600;700&display=swap">
<style>
:root{box-sizing:border-box;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px);
--bg:#a21e0c;--bg2:#6f1106;--card:rgba(17,44,41,.8);--txt:#f6e9cc;--mut:#d8c08e;--acc:#e8c47c;--accT:#1d0b06;--pill:#f6e9cc;--pillT:#1d0b06;--line:rgba(232,196,124,.4);--wv:rgba(232,196,124,.1);
--art:url("${artCss}");
--sg:radial-gradient(circle at 50% 100%,transparent 0 30%,var(--wv) 31% 34%,transparent 35% 52%,var(--wv) 53% 56%,transparent 57% 74%,var(--wv) 75% 78%,transparent 79%)}
@media(prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#3a0d07;--bg2:#150504;--card:rgba(9,28,26,.82)}}
:root[data-theme="dark"]{--bg:#3a0d07;--bg2:#150504;--card:rgba(9,28,26,.82)}
*,*::before,*::after{box-sizing:inherit}
html{scroll-padding-top:env(safe-area-inset-top,0px)}
body{margin:0;min-height:100%;background:linear-gradient(var(--bg),var(--bg2)) fixed,var(--bg);color:var(--txt);font:15px/1.7 'Be Vietnam Pro',system-ui,sans-serif}
body::before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;background:var(--sg) 0 0/64px 32px,var(--sg) 32px 16px/64px 32px}
body::after{content:"";position:fixed;inset:0;pointer-events:none;opacity:.14;mix-blend-mode:overlay;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E")}
[hidden]{display:none!important}
a{color:inherit}a:focus-visible,summary:focus-visible{outline:2px solid var(--acc);outline-offset:3px}
.shell{max-width:760px;margin:0 auto;padding:18px 16px 40px}
.brand{display:flex;align-items:center;justify-content:center;text-align:center;gap:12px;margin-bottom:14px;color:var(--acc)}
.stamp{writing-mode:vertical-rl;text-orientation:upright;border:2px solid var(--acc);padding:6px 4px;font:700 11px/1.1 'Chakra Petch',sans-serif;letter-spacing:.05em}
.brand .brand-sub{font:700 clamp(22px,4.5vw,30px)/1.2 'Shippori Mincho',Georgia,serif;letter-spacing:.2em;text-transform:uppercase;color:var(--acc)}
nav{display:flex;gap:6px;width:max-content;max-width:100%;margin:0 auto;overflow-x:auto;padding:2px 2px 16px;scrollbar-width:none}
nav a{flex:none;padding:6px 15px;border-radius:99px;border:1px solid var(--line);text-decoration:none;font:600 13px 'Chakra Petch',sans-serif}
nav a.on{background:var(--acc);color:var(--accT);border-color:var(--acc)}
.v{animation:in .35s both}@keyframes in{from{opacity:0}}
@media(prefers-reduced-motion:reduce){.v{animation:none}.pill{transition:none}}
h1,h2,h3,h4{font-family:'Chakra Petch',sans-serif;margin:0}
h1{font-size:25px;line-height:1.25;letter-spacing:.06em;font-weight:700}
h2{font-size:32px;line-height:1.2;color:var(--acc);margin:2px 0 14px}
p{margin:0 0 12px}.mut{color:var(--mut)}
.card{max-width:440px;margin:6px auto;padding:30px 22px 12px;text-align:center;background:var(--card);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid var(--line);border-radius:36px}
.card.m{position:relative;overflow:hidden;isolation:isolate}
.card.m::before{content:"";position:absolute;inset:-30px;z-index:-1;background:var(--art) center/cover;filter:blur(26px) saturate(1.3);opacity:.5}
.av{width:156px;aspect-ratio:1;margin:0 auto 18px;border-radius:26px;background:var(--art) center/cover;border:2px solid var(--acc);box-shadow:0 12px 32px rgba(0,0,0,.45)}
.soc{display:flex;justify-content:center;gap:12px;margin:14px 0 18px}
.soc a{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;border:1px solid var(--line);text-decoration:none}
.ic{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.pill{display:flex;align-items:center;gap:14px;margin:0 0 12px;padding:6px;border-radius:99px;background:var(--pill);color:var(--pillT);text-decoration:none;font-weight:600;box-shadow:0 6px 18px rgba(0,0,0,.3);transition:transform .2s}
.pill:hover{transform:translateY(-2px)}
.pill b{flex:none;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:var(--c,var(--acc));color:var(--bc,var(--accT))}
.pill span{flex:1;text-align:center;margin-right:46px;line-height:1.3;font-family:'Chakra Petch',sans-serif;font-size:16px}
.pill small{display:block;font:400 12px 'Be Vietnam Pro',sans-serif;opacity:.7}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}
.chips span{border:1px solid var(--line);border-radius:99px;padding:2px 13px;font-size:13px}
.tl{border-left:1px solid var(--acc);padding-left:22px;margin:24px 0 24px 6px}
.tl>div{position:relative;margin-bottom:22px}
.tl>div::before{content:"";position:absolute;left:-28px;top:7px;width:11px;height:11px;border-radius:50%;background:var(--acc)}
.tl b{font:600 13px 'Chakra Petch',sans-serif;color:var(--acc)}
.tl h3{font-size:18px;margin:0 0 4px}.tl p{margin:0}
blockquote{margin:28px 0;padding:6px 0 6px 20px;border-left:3px solid var(--acc);font:500 21px/1.5 'Chakra Petch',sans-serif}
.proj{position:relative;margin:20px 0;padding:24px 22px 16px;background:var(--card);border:1px solid var(--acc);border-radius:4px;outline:1px solid var(--line);outline-offset:5px}
.proj h3{font-size:24px;margin-bottom:8px}
.tag{display:inline-block;background:var(--acc);color:var(--accT);font:600 12px 'Chakra Petch',sans-serif;padding:1px 10px;border-radius:99px;margin-left:8px;vertical-align:middle}
details{border-top:1px solid var(--line)}
summary{cursor:pointer;padding:14px 0;font:600 17px 'Chakra Petch',sans-serif;list-style:none;display:flex;justify-content:space-between;gap:10px}
summary::-webkit-details-marker{display:none}
summary::after{content:"+";color:var(--acc);font-size:22px;line-height:1}details[open] summary::after{content:"–"}
details ul{padding-left:18px;margin:0 0 14px}details li{margin-bottom:6px}
.gh{font-size:26px;color:var(--acc);margin:36px 0 2px}
.case{margin:16px 0}.case h4{margin:0 0 8px;font-size:15px;display:flex;gap:12px;align-items:center}.case h4::after{content:"";flex:1;height:1px;background:var(--line)}
.shelf,.bento{display:grid;gap:8px;grid-template-columns:repeat(4,1fr)}
.bento{grid-auto-rows:clamp(70px,16vw,120px)}
.slot{border:1px solid var(--acc);border-radius:3px;padding:6px;background:var(--card);aspect-ratio:4/3;overflow:hidden}
.slot img{width:100%;height:100%;object-fit:cover;display:block;border-radius:2px}
.bento .slot{aspect-ratio:auto}
.slot i{height:100%;display:grid;place-content:center;text-align:center;border:1px dashed var(--line);font:500 11px/1.4 'Chakra Petch',sans-serif;color:var(--mut)}
.slot i b{font-size:22px;color:var(--acc);font-weight:500}
.big,.h{grid-column:span 2;grid-row:span 2}.p{grid-column:span 4;grid-row:span 2}
@media(max-width:520px){.shelf{grid-template-columns:repeat(2,1fr)}}
.exh-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:18px}
@media(max-width:639px){.exh-grid{grid-template-columns:repeat(2,1fr)}}
.exh-card{position:relative;width:100%;height:100%;min-height:300px;display:flex;flex-direction:column;align-items:stretch;padding:0;text-align:center;border:0;background:transparent;color:var(--txt);cursor:pointer;transition:transform .2s}
.exh-card:hover{transform:translateY(-6px)}
.exh-top,.exh-bot{position:relative;width:100%;flex:none;pointer-events:none}
.exh-top svg,.exh-bot svg{width:100%;height:auto;display:block;filter:drop-shadow(0 6px 14px rgba(0,0,0,.45))}
.exh-top .exh-seal{position:absolute;left:50%;top:49%;transform:translate(-50%,-50%);min-width:30px;height:30px;border-radius:50%;background:#150504;font-size:15px}
.exh-mid{position:relative;flex:1;margin:-1px 11.8%;padding:16px 12px;background:var(--card);border-left:2px solid var(--acc);border-right:2px solid var(--acc);display:flex;align-items:center;justify-content:center;box-shadow:0 12px 26px rgba(0,0,0,.42)}
.exh-mid::before,.exh-mid::after{content:"";position:absolute;top:0;bottom:0;width:3px;border-left:1px solid rgba(232,196,124,.55);border-right:1px solid rgba(232,196,124,.55)}
.exh-mid::before{left:4px}.exh-mid::after{right:4px}
.exh-card h3{position:relative;z-index:1;margin:0;font-size:13.5px;line-height:1.4;color:var(--txt);word-break:break-word}
.exh-seal{position:relative;z-index:1;display:inline-flex;align-items:center;justify-content:center;min-width:34px;height:34px;padding:0 6px;border:1px solid var(--acc);border-radius:3px;background:rgba(111,17,6,.85);color:var(--acc);font:700 16px/1 'Shippori Mincho',Georgia,serif;flex:none}
.exh-modal{position:fixed;inset:0;z-index:50;background:rgba(0,0,0,.82);backdrop-filter:blur(6px);overflow-y:auto;padding:18px;display:flex;align-items:flex-start;justify-content:center}
.exh-modal-inner{width:100%;max-width:760px;margin:auto 0}
.exh-modal .proj{margin:0}
.exh-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:14px}
.exh-head-l{display:flex;align-items:center;gap:12px;min-width:0}
.exh-head-l h3{margin:0;color:var(--acc);font-size:21px;line-height:1.3}
.exh-head-r{display:flex;align-items:center;gap:8px;flex:none}
.exh-close{width:30px;height:30px;border-radius:6px;border:1px solid rgba(232,196,124,.35);background:transparent;color:var(--txt);font-size:15px;cursor:pointer;display:grid;place-items:center}
.exh-close:hover{background:rgba(255,255,255,.1);border-color:var(--acc)}
.exh-count{font:600 12px 'Chakra Petch',sans-serif;color:var(--mut)}
.exh-frame{padding:10px;border:1px solid rgba(232,196,124,.75);border-radius:4px;background:rgba(7,21,19,.9);box-shadow:0 14px 34px rgba(0,0,0,.45)}
.exh-stage{position:relative;aspect-ratio:16/10;width:100%;background:rgba(0,0,0,.85);border:1px solid rgba(232,196,124,.3);overflow:hidden}
.exh-slide{width:100%;height:100%}.exh-slide img,.exh-slide video{width:100%;height:100%;object-fit:contain;display:block}
.exh-nav{position:absolute;top:50%;transform:translateY(-50%);width:36px;height:36px;border-radius:50%;background:rgba(0,0,0,.65);border:1px solid rgba(232,196,124,.5);color:var(--txt);font:700 22px/1 sans-serif;cursor:pointer;display:grid;place-items:center}
.exh-nav.prev{left:8px}.exh-nav.next{right:8px}
.exh-meta{display:flex;justify-content:space-between;gap:10px;padding:10px 4px 4px;font-size:12px;color:var(--mut)}
.exh-cap{font-family:'Chakra Petch',sans-serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.exh-thumbs{display:flex;gap:8px;overflow-x:auto;padding-top:8px}
.exh-thumb{position:relative;flex:none;width:64px;height:48px;padding:0;border-radius:2px;border:1px solid rgba(232,196,124,.3);background:#112c29;opacity:.6;overflow:hidden;cursor:pointer}
.exh-thumb.on{opacity:1;border-color:var(--acc);box-shadow:0 0 0 1px var(--acc)}
.exh-thumb img,.exh-thumb video{width:100%;height:100%;object-fit:cover;display:block}
.exh-play{position:absolute;inset:0;display:grid;place-items:center;background:rgba(0,0,0,.35);color:var(--acc);font-size:12px}
.exh-desc{margin-top:18px;padding-top:14px;border-top:1px solid var(--line);font-size:14.5px;line-height:1.7}
.exh-sub{font:700 17px/1.3 'Chakra Petch',sans-serif;color:var(--acc);margin:18px 0 8px}
.exh-bul{display:flex;gap:10px;margin:0 0 8px;padding-left:4px}.exh-bul>span{color:var(--acc)}.exh-bul>p{margin:0}
footer{margin-top:44px;text-align:center;font-size:13px;color:var(--mut)}
</style>
</head>
<body>
${symbolDefs()}
<div class="shell">
<header class="brand">${data.brand.stamp ? `<span class="stamp">${esc(data.brand.stamp)}</span>` : ''}<span class="brand-sub">${esc((data.brand.subtitle || 'ARTIST PROFILE').toUpperCase())}</span></header>
<nav aria-label="Điều hướng">
<a href="#home">Trang chủ</a><a href="#about">About me</a><a href="#music">My Music</a><a href="#projects">Projects</a><a href="#gallery">My Gallery</a><a href="#contact">Contact</a>
</nav>
<main>

<section class="v" id="home">
<div class="card">
<div class="av" role="img" aria-label="${esc(data.home.artworkAlt)}"></div>
<h1>${esc(data.home.fullName)}</h1>
<p class="mut" style="margin:6px 0 2px;font:600 15px 'Chakra Petch',sans-serif">${esc(data.home.stageName)}</p>
<p class="mut" style="font-size:13.5px">${esc(data.home.tagline)}</p>
<div class="soc">${socialHtml}</div>
${homePillsHtml}
</div>
</section>

<section class="v" id="about" hidden>
<h2>${esc(data.about.heading)}</h2>
<h1>${esc(data.home.fullName)}</h1>
<p class="mut" style="margin:4px 0 14px">${esc(data.home.tagline)}</p>
<div class="chips">${data.about.chips.map((c) => `<span>${esc(c)}</span>`).join('')}</div>
<p>${esc(data.about.introPrefix)}<b>${esc(data.about.introHighlight1)}</b>${esc(data.about.introMiddle)}<b>${esc(data.about.introHighlight2)}</b>${esc(data.about.introSuffix)}</p>
<div class="tl">
${data.about.timeline
  .map((t) => `<div><b>${esc(t.period)}</b><h3>${esc(t.title)}</h3><p>${esc(t.description)}</p></div>`)
  .join('\n')}
</div>
<h3 style="font-size:20px;margin-bottom:6px">${esc(data.about.whyHeading)}</h3>
<p>${esc(data.about.whyBody)}</p>
<p style="margin-top:18px">${esc(data.about.hobbiesLabel)}</p>
<div class="chips">${data.about.hobbies.map((h) => `<span>${esc(h)}</span>`).join('')}</div>
<blockquote>${esc(data.about.quote)}</blockquote>
${data.about.closing.split('\n').filter(Boolean).map((p) => `<p>${esc(p)}</p>`).join('\n')}
</section>

<section class="v" id="music" hidden>
<div class="card m">
<div class="av" role="img" aria-label="${esc(data.music.artworkAlt)}"></div>
<h1>${esc(data.music.title)}</h1>
<p class="mut" style="margin:4px 0 0;font:600 15px 'Chakra Petch',sans-serif">${esc(data.music.subtitle)}</p>
<div class="soc">${socialHtml}</div>
<div id="links">${musicPillsHtml}</div>
</div>
</section>

<section class="v" id="projects" hidden>
<h2>${esc(data.projects.heading)}</h2>
${projectsHtml}
</section>

<section class="v" id="gallery" hidden>
<h2>${esc(data.gallery.heading)}</h2>
<p class="mut">${esc(data.gallery.intro)}</p>
<div id="gal">${galleryHtml}</div>
</section>

<section class="v" id="contact" hidden>
<div class="card" style="padding-bottom:14px">
<h2 style="margin-top:0">${esc(data.contact.heading)}</h2>
<p class="mut">${esc(data.contact.intro)}</p>
<div id="ct" style="margin-top:20px">${contactPillsHtml}</div>
</div>
</section>

</main>
<footer>${esc(data.brand.footer)}</footer>
</div>
<script>
const $=s=>document.querySelector(s),ids=['home','about','music','projects','gallery','contact'];
function go(){let h=location.hash.slice(1);if(!ids.includes(h))h='home';
ids.forEach(i=>$('#'+i).hidden=i!==h);
document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+h));
scrollTo(0,0)}
addEventListener('hashchange',go);go();
const closeModals=()=>document.querySelectorAll('.exh-modal').forEach(m=>{if(!m.hidden){m.querySelectorAll('video').forEach(v=>v.pause());m.hidden=true}});
document.querySelectorAll('.exh').forEach(ex=>{
const slides=[...ex.querySelectorAll('.exh-slide')],thumbs=[...ex.querySelectorAll('.exh-thumb')],cap=ex.querySelector('.exh-cap'),cnt=ex.querySelector('.exh-count');
if(!slides.length)return;let i=0,sx=null;
const show=n=>{i=(n+slides.length)%slides.length;
slides.forEach((s,k)=>{s.hidden=k!==i;const v=s.querySelector('video');if(v&&k!==i)v.pause()});
thumbs.forEach((t,k)=>t.classList.toggle('on',k===i));
if(cap)cap.textContent=slides[i].dataset.cap||'';if(cnt)cnt.textContent=(i+1)+' / '+slides.length};
ex._showVideo=()=>{const vi=slides.findIndex(s=>s.querySelector('video'));show(vi>=0?vi:0);
const v=slides[vi>=0?vi:0]?.querySelector('video');if(v){v.play().catch(()=>{v.muted=true;v.play().catch(()=>{})})}};
ex.querySelector('.prev')?.addEventListener('click',()=>show(i-1));
ex.querySelector('.next')?.addEventListener('click',()=>show(i+1));
thumbs.forEach((t,k)=>t.addEventListener('click',()=>show(k)));
const st=ex.querySelector('.exh-stage');
st?.addEventListener('touchstart',e=>{sx=e.touches[0]?.clientX??null},{passive:true});
st?.addEventListener('touchend',e=>{if(sx===null)return;const d=(e.changedTouches[0]?.clientX??sx)-sx;sx=null;if(Math.abs(d)>42)show(d<0?i+1:i-1)});
});
document.querySelectorAll('.exh-card').forEach(b=>b.addEventListener('click',()=>{
const m=document.querySelector('.exh-modal[data-exh-modal="'+b.dataset.exh+'"]');if(m){m.hidden=false;m.querySelector('.exh')?._showVideo?.()}}));
document.querySelectorAll('.exh-modal').forEach(m=>{
m.addEventListener('click',e=>{if(e.target===m)closeModals()});
m.querySelector('.exh-close')?.addEventListener('click',closeModals)});
addEventListener('keydown',e=>{if(e.key==='Escape')closeModals()});
</script>
</body>
</html>`;
}

export async function fileToCompressedDataUrl(file: File, maxDim = 960, quality = 0.85): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Không thể đọc file ảnh.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Định dạng ảnh không hợp lệ.'));
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
