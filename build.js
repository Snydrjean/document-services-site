/*
  BUILD SCRIPT
  Turns site.config.json + the files in /pages into your finished website
  in /dist. Vercel runs this for you every time you save a change.
  You should not need to edit this file. Edit site.config.json for your
  details and the files in /pages for the words on each page.
*/
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const OUT = path.join(ROOT, "dist");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");

/* ---------- settings ---------- */
const raw = JSON.parse(read("site.config.json"));
const has = (v) => v !== undefined && v !== null && String(v).trim() !== "";
const str = (v, fallback = "") => (has(v) ? String(v).trim() : fallback);
const webLink = (v) => (/^https?:\/\//i.test(str(v)) ? str(v) : "");
const hex = (v, fallback) => (/^#[0-9a-f]{6}$/i.test(str(v)) ? str(v) : fallback);
const money = (n) => "$" + Number(n).toLocaleString("en-US");
const esc = (v) =>
  String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function mix(color, target, amount) {
  const p = (c, i) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16);
  return "#" + [0, 1, 2].map((i) =>
    Math.round(p(color, i) + (p(target, i) - p(color, i)) * amount).toString(16).padStart(2, "0")).join("");
}

function siteUrl() {
  let u = webLink(raw.siteUrl);
  if (!u && has(process.env.VERCEL_PROJECT_PRODUCTION_URL)) u = "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (!u && has(process.env.VERCEL_URL)) u = "https://" + process.env.VERCEL_URL;
  return (u || "https://example.com").replace(/\/+$/, "");
}

/* ---------- looks: a ready-made palette and font pairing ----------
   Pick one with "look" in site.config.json. "accentColor", "darkColor" and
   "fontStyle" are optional: fill them in only to override the look. */
const FONTS = {
  modern:    { display: "Archivo", body: "Public Sans", url: "family=Archivo:wght@600;800&family=Public+Sans:wght@400;600" },
  classic:   { display: "Fraunces", body: "Source Sans 3", url: "family=Fraunces:wght@600;800&family=Source+Sans+3:wght@400;600" },
  friendly:  { display: "Poppins", body: "Nunito Sans", url: "family=Poppins:wght@600;800&family=Nunito+Sans:wght@400;600" },
  editorial: { display: "Playfair Display", body: "DM Sans", url: "family=Playfair+Display:wght@600;800&family=DM+Sans:wght@400;600" },
};
const LOOKS = {
  evergreen: { dark: "#101d33", accent: "#0a7d55", font: "modern" },
  harbor:    { dark: "#0f2942", accent: "#1d5fd1", font: "modern" },
  heritage:  { dark: "#2a1f1a", accent: "#9a3b1f", font: "classic" },
  plum:      { dark: "#2b1638", accent: "#7a2e8f", font: "editorial" },
  coast:     { dark: "#12343b", accent: "#0f766e", font: "friendly" },
};
const look = LOOKS[str(raw.look).toLowerCase()] || LOOKS.evergreen;
const accent = hex(raw.accentColor, look.accent);
const dark = hex(raw.darkColor, look.dark);
const font = FONTS[str(raw.fontStyle).toLowerCase()] || FONTS[look.font];

/* ---------- your own images ----------
   Upload a file with one of these names into the assets folder and the site
   picks it up by itself: logo, photo (of you), share (the picture shown when
   your link is texted or posted). */
function findAsset(name, exts) {
  for (const e of exts) if (fs.existsSync(path.join(ROOT, "assets", name + "." + e))) return name + "." + e;
  return "";
}
const logoFile = findAsset("logo", ["svg", "png", "webp", "jpg", "jpeg"]);
const photoFile = findAsset("photo", ["jpg", "jpeg", "png", "webp"]);
const shareFile = findAsset("share", ["png", "jpg", "jpeg"]);
const orderLink = webLink(raw.orderLink);
const showTranslation = raw.showTranslation !== false;
const priceFirst = Number(raw.priceFirst) || 0;
const priceAdditional = Number(raw.priceAdditional) || 0;
const priceTranslation = Number(raw.priceTranslation) || 0;
const reviews = (Array.isArray(raw.reviews) ? raw.reviews : []).filter((r) => r && has(r.text) && has(r.name));
const credentials = (Array.isArray(raw.credentials) ? raw.credentials : []).filter(has).map(String);

const S = {
  businessName: str(raw.businessName, "Your Business Name"),
  ownerName: str(raw.ownerName),
  city: str(raw.city, "Your City"),
  state: str(raw.state),
  serviceArea: str(raw.serviceArea, str(raw.city, "your area")),
  phone: str(raw.phone),
  phoneHref: "tel:" + str(raw.phone).replace(/[^0-9+]/g, ""),
  email: str(raw.email),
  hours: str(raw.hours),
  streetAddress: str(raw.streetAddress),
  zip: str(raw.zip),
  siteUrl: siteUrl(),
  googleSiteVerification: str(raw.googleSiteVerification),
  googleBusinessLink: webLink(raw.googleBusinessLink),
  hasOrderLink: !!orderLink,
  orderHref: orderLink || "/contact/",
  translationHref: webLink(raw.translationLink) || orderLink || "/contact/",
  priceFirst: money(priceFirst),
  priceAdditional: money(priceAdditional),
  priceFirstNumber: priceFirst,
  priceAdditionalNumber: priceAdditional,
  priceTranslationNumber: priceTranslation,
  priceTranslation: priceTranslation ? money(priceTranslation) + " per document" : "Quoted for your documents",
  hasTranslationPrice: priceTranslation > 0,
  priceNote: str(raw.priceNote),
  showTranslation,
  andTranslation: showTranslation ? " and translation" : "",
  translatesClause: showTranslation ? ", translates it if your destination asks for that," : "",
  andTranslationTitle: showTranslation ? " and Translation" : "",
  translationLanguages: str(raw.translationLanguages),
  turnaround: str(raw.turnaround),
  replyTime: str(raw.replyTime, "within one business day"),
  noReportText: str(raw.noReportText),
  aboutStory: str(raw.aboutStory),
  hasCredentials: credentials.length > 0,
  hasReviews: reviews.length > 0,
  cityState: [str(raw.city, "Your City"), str(raw.state)].filter(has).join(", "),
  year: String(new Date().getFullYear()),
  headline: str(raw.headline),
  subheadline: str(raw.subheadline),
  logoFile, photoFile,
  shareImageUrl: shareFile ? siteUrl() + "/assets/" + shareFile : "",
  fontsUrl: "https://fonts.googleapis.com/css2?" + font.url + "&family=IBM+Plex+Mono:wght@500&display=swap",
  fontDisplay: font.display, fontBody: font.body,
};

/* ---------- tiny template language ----------
   {{name}}            a setting, safely escaped
   {{{name}}}          a ready-made block of HTML
   {{#if name}} ... {{else}} ... {{/if}}   show only when the setting is on or filled in
*/
function render(tpl, data) {
  const block = /\{\{#if (\w+)\}\}((?:(?!\{\{#if )[\s\S])*?)\{\{\/if\}\}/;
  let m;
  while ((m = block.exec(tpl))) {
    const [whole, key, body] = m;
    const parts = body.split("{{else}}");
    const on = data[key] === true || (data[key] !== false && has(data[key]));
    tpl = tpl.replace(whole, () => (on ? parts[0] : parts[1] || ""));
  }
  return tpl
    .replace(/\{\{\{(\w+)\}\}\}/g, (_, k) => (data[k] === undefined ? "" : String(data[k])))
    .replace(/\{\{(\w+)\}\}/g, (_, k) => (data[k] === undefined ? "" : esc(data[k])));
}

/* ---------- pages ---------- */
const PAGES = [
  { slug: "", file: "home.html", nav: "Home",
    title: `FBI Background Check Apostille${S.andTranslationTitle} in ${S.cityState} | ${S.businessName}`,
    description: `${S.businessName} handles FBI background check apostilles${S.andTranslation} for ${S.serviceArea}. Clear prices, online ordering and updates until your document arrives.` },
  { slug: "fbi-apostille", file: "fbi-apostille.html", nav: "FBI Apostille", crumb: "FBI Apostille", service: "FBI Background Check Apostille",
    title: `FBI Background Check Apostille Service in ${S.cityState} | ${S.businessName}`,
    description: `Get your FBI Identity History Summary apostilled by the U.S. Department of State. ${S.businessName} checks your report, files it and ships it back. From ${S.priceFirst}.` },
  { slug: "translation", file: "translation.html", nav: "Translation", crumb: "Translation", service: "Certified Document Translation", needs: "showTranslation",
    title: `FBI Background Check Translation in ${S.cityState} | ${S.businessName}`,
    description: `Translation of your FBI background check and apostille for use abroad, from ${S.businessName} in ${S.cityState}.` },
  { slug: "pricing", file: "pricing.html", nav: "Pricing", crumb: "Pricing",
    title: `Apostille Pricing: ${S.priceFirst} First Document | ${S.businessName}`,
    description: `FBI background check apostille pricing from ${S.businessName}: ${S.priceFirst} for the first document, ${S.priceAdditional} for each additional one. See what's included.` },
  { slug: "how-it-works", file: "how-it-works.html", nav: "How It Works", crumb: "How It Works",
    title: `How an FBI Background Check Apostille Works | ${S.businessName}`,
    description: `Step by step: how to get an FBI background check apostilled, what to send, who files it and how it gets back to you.` },
  { slug: "countries", file: "countries.html", nav: "Countries", crumb: "Countries",
    title: `Apostille or Authentication? What Your Destination Country Needs | ${S.businessName}`,
    description: `Whether your FBI background check needs an apostille or an authentication depends on the country it's going to. Here's how to tell.` },
  { slug: "faq", file: "faq.html", nav: "FAQ", crumb: "FAQ",
    title: `FBI Apostille Questions and Answers | ${S.businessName}`,
    description: `Answers to common questions about FBI background check apostilles: timing, notarization, report age, family orders${showTranslation ? ", shipping and translation" : " and shipping"}.` },
  { slug: "about", file: "about.html", nav: "About", crumb: "About",
    title: `About ${S.businessName} | Apostille Service in ${S.cityState}`,
    description: `${S.businessName} is a private document service in ${S.cityState} that handles FBI background check apostilles${S.andTranslation}.` },
  { slug: "contact", file: "contact.html", nav: "Contact", crumb: "Contact",
    title: `Contact ${S.businessName} | ${S.cityState}`,
    description: `Call or email ${S.businessName} about your FBI background check apostille${S.andTranslation}. We reply ${S.replyTime}.` },
  { slug: "privacy", file: "privacy.html", crumb: "Privacy", footer: "Privacy",
    title: `Privacy | ${S.businessName}`, description: `How ${S.businessName} collects, uses and protects your information.` },
  { slug: "terms", file: "terms.html", crumb: "Terms", footer: "Terms",
    title: `Terms of Service | ${S.businessName}`, description: `The terms that apply when you order from ${S.businessName}.` },
].filter((p) => !p.needs || S[p.needs]);

const url = (slug) => S.siteUrl + "/" + (slug ? slug + "/" : "");

/* ---------- questions (shared by the FAQ page, the home page and the search data) ---------- */
const FAQ = [
  ["What is an apostille?", "An apostille is a certificate that makes a U.S. document valid in another country that belongs to the Hague Apostille Convention. For an FBI background check, only the U.S. Department of State can issue it."],
  ["How long does it take?", (has(S.turnaround) ? S.turnaround : "Timing depends on the U.S. Department of State, so ask us for the current estimate.") + " It's an estimate, not a guarantee."],
  ["How much does it cost?", `${S.priceFirst} for the first document and ${S.priceAdditional} for each additional document in the same order. Shipping is extra and depends on the option you choose.`],
  ["Should I get my report notarized first?", "No. Don't notarize it, write on it or change it. Any of those can get it rejected."],
  ["Is my report too old?", "That depends on who asked you for it. Many want a recent report, so check with them before you order."],
  ["My whole family is going. How many do we need?", "One for each person. If a report is going to more than one country, you need one for each country too."],
  ["How does shipping work?", "You choose when you order: how your report gets to us and how the finished apostille comes back to you. Shipping costs depend on the option you pick."],
  ["What if my country isn't in the Hague Convention?", "Tell us the country before you order. Countries outside the convention need a different certificate, called an authentication, and usually a further step at that country's embassy or consulate."],
  showTranslation && ["Do I need a translation?", "It depends on the country. Many ask for the report and the apostille in their official language, and some only accept certain translators. Ask whoever requested it, then tell us."],
  ["Can a state office or a notary apostille an FBI report?", "No. The FBI is a federal agency, so its reports can only be apostilled by the U.S. Department of State. A state Secretary of State or a notary stamp will not work."],
  ["What do I do when it arrives?", "Keep the apostille attached to your report. Separating the pages voids it."],
  ["Are you a government office?", `No. ${S.businessName} is a private business that handles the paperwork and filing for you.`],
].filter(Boolean);

const faqHtml = (items) =>
  `<dl class="faq">` + items.map(([q, a]) => `<div><dt>${esc(q)}</dt><dd>${esc(a)}</dd></div>`).join("") + `</dl>`;

/* ---------- data search engines and AI tools read ---------- */
function business() {
  const address = { "@type": "PostalAddress", addressLocality: S.city, addressCountry: "US" };
  if (has(S.state)) address.addressRegion = S.state;
  if (has(S.streetAddress)) address.streetAddress = S.streetAddress;
  if (has(S.zip)) address.postalCode = S.zip;
  const b = {
    "@type": "ProfessionalService", "@id": S.siteUrl + "/#business",
    name: S.businessName, url: S.siteUrl + "/", areaServed: S.serviceArea, address,
    priceRange: `${S.priceAdditional} to ${S.priceFirst} per document`,
  };
  if (has(S.phone)) b.telephone = S.phone;
  if (has(S.email)) b.email = S.email;
  if (has(S.hours)) b.description = `${S.businessName} handles FBI background check apostilles${S.andTranslation} for ${S.serviceArea}. Hours: ${S.hours}`;
  if (has(S.googleBusinessLink)) b.sameAs = [S.googleBusinessLink];
  if (logoFile) b.logo = S.siteUrl + "/assets/" + logoFile;
  if (shareFile || photoFile) b.image = S.siteUrl + "/assets/" + (shareFile || photoFile);
  return b;
}
function structuredData(page) {
  const graph = [business(), { "@type": "WebSite", "@id": S.siteUrl + "/#website", url: S.siteUrl + "/", name: S.businessName }];
  if (page.slug) {
    graph.push({ "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: url("") },
      { "@type": "ListItem", position: 2, name: page.crumb, item: url(page.slug) } ] });
  }
  if (page.service) {
    const svc = { "@type": "Service", name: page.service, serviceType: page.service,
      provider: { "@id": S.siteUrl + "/#business" }, areaServed: S.serviceArea, url: url(page.slug) };
    if (page.slug === "fbi-apostille")
      svc.offers = { "@type": "Offer", price: String(S.priceFirstNumber), priceCurrency: "USD", description: "First document" };
    graph.push(svc);
  }
  if (page.slug === "faq")
    graph.push({ "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => (
      { "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

/* ---------- shared pieces ---------- */
const navLinks = (current, cls) => PAGES.filter((p) => p.nav && p.slug).map((p) =>
  `<a href="/${p.slug}/"${p.slug === current ? ' aria-current="page"' : ""}>${esc(p.nav)}</a>`).join(cls || "");
const reviewsHtml = reviews.map((r) =>
  `<figure class="quote"><blockquote>${esc(r.text)}</blockquote><figcaption>${esc(r.name)}</figcaption></figure>`).join("");
const credentialsHtml = credentials.map((c) => `<li>${esc(c)}</li>`).join("");
const aboutHtml = S.aboutStory.split(/\n\s*\n/).filter(has).map((p) => `<p>${esc(p.trim())}</p>`).join("");

/* ---------- build ---------- */
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, "assets"), { recursive: true });
for (const f of fs.readdirSync(path.join(ROOT, "assets")))
  fs.copyFileSync(path.join(ROOT, "assets", f), path.join(OUT, "assets", f));

/* A browser tab icon made from your initials and button color */
const initials = S.businessName.split(/\s+/).filter((w) => /^[A-Za-z0-9]/.test(w)).slice(0, 2).map((w) => w[0].toUpperCase()).join("") || "A";
fs.writeFileSync(path.join(OUT, "favicon.svg"),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="${accent}"/>` +
  `<text x="32" y="43" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="${initials.length > 1 ? 28 : 36}" fill="#ffffff">${esc(initials)}</text></svg>\n`);

const layout = read("pages/_layout.html");
function write(page, file) {
  const data = Object.assign({}, S, {
    pageTitle: page.title, pageDescription: page.description,
    canonical: page.slug === "404" ? "" : url(page.slug),
    isHome: page.slug === "", crumb: page.crumb || "",
    navLinks: navLinks(page.slug), footerLinks: navLinks(page.slug),
    legalLinks: PAGES.filter((p) => p.footer).map((p) => `<a href="/${p.slug}/">${esc(p.footer)}</a>`).join(" &middot; "),
    structuredData: page.slug === "404" ? "" : structuredData(page),
    faqAll: faqHtml(FAQ), faqTop: faqHtml(FAQ.slice(1, 7)),
    reviewsHtml, credentialsHtml, aboutHtml,
    accent, accentDark: mix(accent, "#000000", 0.2), accentWash: mix(accent, "#ffffff", 0.88), dark,
  });
  data.content = render(read("pages/" + page.file), data);
  const html = render(layout, data);
  const target = path.join(OUT, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html);
}
for (const p of PAGES) write(p, p.slug ? p.slug + "/index.html" : "index.html");
write({ slug: "404", file: "404.html", title: `Page not found | ${S.businessName}`, description: "That page doesn't exist." }, "404.html");

/* sitemap.xml and robots.txt: what you submit to Google Search Console */
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(OUT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  PAGES.map((p) => `  <url><loc>${esc(url(p.slug))}</loc><lastmod>${today}</lastmod></url>`).join("\n") + `\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${S.siteUrl}/sitemap.xml\n`);

/* llms.txt: a plain summary of the business for AI assistants */
const line = (label, v) => (has(v) ? `- ${label}: ${v}\n` : "");
fs.writeFileSync(path.join(OUT, "llms.txt"),
  `# ${S.businessName}\n\n` +
  `> ${S.businessName} is a private business in ${S.cityState} that handles FBI background check apostilles${S.andTranslation} for ${S.serviceArea}. It is not a government agency or a law firm.\n\n` +
  `## Key facts\n` +
  line("Service", "FBI background check (Identity History Summary) apostille through the U.S. Department of State") +
  (showTranslation ? line("Also offered", "Translation of the FBI report and apostille" + (has(S.translationLanguages) ? ` (${S.translationLanguages})` : "")) : "") +
  line("Price", `${S.priceFirst} first document, ${S.priceAdditional} each additional document in the same order. Shipping extra.`) +
  (showTranslation ? line("Translation price", S.priceTranslation) : "") +
  line("Turnaround", S.turnaround) + line("Area served", S.serviceArea) + line("Phone", S.phone) + line("Email", S.email) +
  line("Hours", S.hours) + (S.hasOrderLink ? line("Order online", orderLink) : "") +
  `\n## Pages\n` + PAGES.map((p) => `- [${p.nav || p.footer}](${url(p.slug)}): ${p.description}`).join("\n") +
  `\n\n## Common questions\n` + FAQ.map(([q, a]) => `### ${q}\n${a}\n`).join("\n"));

console.log(`Built ${PAGES.length + 1} pages for ${S.businessName} at ${S.siteUrl}`);
