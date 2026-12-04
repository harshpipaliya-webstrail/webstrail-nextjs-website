// Shared promo banners. Content pages are raw HTML, so place the markers
// <!--BlogPageBanner--> / <!--ServicePageBanner--> where a banner should render.
const HREF = '/dental-pms-hipaa-architecture-checklist/';
const LOGO = '/Webstrail%20Design%20System/assets/webstrail-logo.png';

const arrow =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" width="20" height="20" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';

const doc = `<img class="pb__cover" src="/checklist/cover.png" alt="" aria-hidden="true" loading="lazy"/>`;

export function BlogPageBanner(): string {
  return `<div class="pb pb--blog"><div class="wrap"><div class="pb__card pb__card--dark reveal">
<div class="pb__art">${doc}</div>
<div class="pb__body"><p class="pb__eyebrow"><span></span>FREE TECHNICAL CHECKLIST · 8-PAGE PDF</p>
<h2>Planning a Multi-PMS Integration?</h2>
<p class="pb__text">Get the exact architecture checklist our engineers use to unify Open Dental, Dentrix, Eaglesoft, Curve &amp; tab32—with &lt;2s sync latency, idempotent ledger writebacks, and SOC 2 Type II / HIPAA controls from commit one.</p>
<div class="pb__row"><a class="pb__btn" href="${HREF}">Download the Free Checklist (PDF) ${arrow}</a><span class="pb__note">Instant PDF download<br/><em>No sales pitch · 2-field form</em></span></div></div>
</div></div></div>`;
}

export function ServicePageBanner(): string {
  return `<div class="pb pb--service"><div class="pb__card pb__card--light reveal">
<div class="pb__body"><p class="pb__eyebrow">SCOPING A CUSTOM BUILD?</p>
<h2>Download the DSO &amp; Dental-Tech Architecture Checklist (8-Page PDF)</h2>
<p class="pb__text">Includes our Build vs. Buy comparison matrix, 5 questions to scope a discovery sprint before writing code, and a printable 12-point HIPAA &amp; SOC 2 Type II vendor audit.</p>
<div class="pb__row"><a class="pb__btn" href="${HREF}">Get the Free PDF Checklist ${arrow}</a><span class="pb__note">2-field form · Instant download</span></div></div>
<div class="pb__art">${doc}</div>
</div></div>`;
}

export const BANNER_CSS = `
.pb{margin:40px 0}.pb--blog{margin:0;padding:48px 0}
.pb__card{position:relative;display:flex;align-items:center;gap:56px;border-radius:20px;padding:48px 56px;overflow:hidden}
.pb__card--dark{background:linear-gradient(135deg,#0f1623,#1b2433 60%,#142a44);color:#fff;border:1px solid rgba(255,255,255,.08)}
.pb__card--dark::before{content:"";position:absolute;left:0;right:0;top:0;height:5px;background:linear-gradient(90deg,#e8a33d 0,#ee5a24 50%,#38b6f0 50%,#1d8ad8)}
.pb__card--light{background:#f6f8fc;color:#1b2433;border:1px solid #dbe3f0;justify-content:space-between;border-left:5px solid #1d8ad8}
.pb__body{flex:1;min-width:0}
.pb .pb__eyebrow{display:flex;align-items:center;gap:10px;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;margin:0 0 14px;color:#f0b04a}
.pb__eyebrow span{width:10px;height:10px;border-radius:50%;background:#e8a33d}
.pb__card--light .pb__eyebrow{color:#1d8ad8}
.pb h2{font-size:clamp(24px,3vw,36px);line-height:1.15;margin:0 0 16px;color:inherit;font-weight:700}
.pb .pb__text{font-size:17px;line-height:1.65;margin:0 0 26px;color:#e6ecf5}
.pb__card--light .pb__text{color:#3a4557}
.pb__card--dark h2{color:#fff}
.pb__card--dark .pb__note{color:#fff}.pb__card--dark .pb__note em{color:#c5cfdd;opacity:1}
.pb__row{display:flex;align-items:center;gap:22px;flex-wrap:wrap}
.pb__btn{display:inline-flex;align-items:center;gap:12px;padding:15px 28px;border-radius:12px;background:linear-gradient(180deg,#f4692a,#e24e17);color:#fff!important;font-weight:600;font-size:18px;text-decoration:none;box-shadow:0 8px 22px rgba(238,90,36,.35);transition:transform .15s}
.pb__btn:hover{transform:translateY(-2px)}
.pb__note{font-size:15px;line-height:1.5;opacity:.85}.pb__note em{font-style:normal;opacity:.65}
.pb__art{flex:0 0 260px;display:flex;justify-content:center}
.pb__cover{width:230px;height:auto;border-radius:8px;box-shadow:10px 10px 0 rgba(120,130,150,.35),0 12px 30px rgba(0,0,0,.25)}
.pb__doc{width:230px;min-height:300px;background:#fff;color:#1b2433;border-radius:10px;padding:18px 18px 14px;box-shadow:10px 10px 0 rgba(120,130,150,.35),0 12px 30px rgba(0,0,0,.25);font-size:10px;display:flex;flex-direction:column;gap:8px}
.pb__bar{display:block;height:3px;background:linear-gradient(90deg,#e8a33d 0,#ee5a24 40%,#38b6f0 40%,#1d8ad8)}
.pb__logo{height:20px;width:auto;align-self:flex-start;margin-top:4px}
.pb__tag{font-size:6px;font-weight:700;color:#ee5a24}
.pb__doc b{font-size:12px;line-height:1.35}
.pb__sw{display:block;height:5px;width:90px;background:linear-gradient(90deg,#e8a33d 25%,#ee5a24 25% 50%,#38b6f0 50% 75%,#1d8ad8 75%)}
.pb__foot{margin-top:auto;background:#161a22;color:#e8a33d;font-size:6.5px;line-height:1.6;padding:8px;border-top:2px solid #ee5a24}
@media(max-width:860px){.pb__card{flex-direction:column;align-items:flex-start;padding:32px 24px;gap:28px}.pb__card--dark .pb__art{order:2}.pb__art{flex-basis:auto;align-self:center}}
`;

export function applyBanners(html: string): { html: string; used: boolean } {
  let used = false;
  const out = html
    .replace(/<!--BlogPageBanner-->/g, () => ((used = true), BlogPageBanner()))
    .replace(/<!--ServicePageBanner-->/g, () => ((used = true), ServicePageBanner()));
  return { html: out, used };
}
