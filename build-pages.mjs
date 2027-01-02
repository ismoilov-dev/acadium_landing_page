// index.html (o'zbekcha manba) va i18n.js lug'atidan SEO bloki, ru/ va en/ sahifalari hamda sitemap.xml ni yasaydi.
// `npx wrangler deploy` uni o'zi ishga tushiradi. Matn o'zgarsa: node build-pages.mjs
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import vm from "node:vm";
import { ABOUT, aboutPage } from "./about.mjs";

const SITE = "https://acadium.uz";
const UPDATED = "2027-01-02"; // sitemap lastmod: matn o'zgarganda yangilang
const LANGS = { uz: { path: "/", locale: "uz_UZ" }, ru: { path: "/ru/", locale: "ru_RU" }, en: { path: "/en/", locale: "en_US" } };

const window = {};
vm.runInNewContext(readFileSync("i18n.js", "utf8"), {
  window,
  document: { readyState: "loading", addEventListener() {}, documentElement: { lang: "uz" } },
});
const { dict } = window.I18N;

const text = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const attr = (s) => text(s).replace(/"/g, "&quot;");
const word = (lang, key) => {
  if (!(key in dict[lang])) throw new Error(`i18n.js: "${lang}" tilida "${key}" yo'q`);
  return dict[lang][key];
};

function jsonLd(lang) {
  const url = SITE + LANGS[lang].path;
  const org = { "@id": `${SITE}/#org` };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization", ...org, name: "Acadium", url: `${SITE}/`, logo: `${SITE}/logo-mark.png`,
        email: "demo@acadium.uz", areaServed: { "@type": "Country", name: "Uzbekistan" },
        description: word(lang, "faq.a0"), disambiguatingDescription: ABOUT[lang].notCom, sameAs: ["https://awards.gov.uz/uz/ecosystem/startups-directory/3371", "https://new.startupbase.uz/uz/ecosystem/startups-directory/3371", "https://t.me/Ismoilovf_dev"],
      },
      { "@type": "WebSite", "@id": `${SITE}/#site`, name: "Acadium", url: `${SITE}/`, inLanguage: Object.keys(LANGS), publisher: org },
      {
        "@type": "SoftwareApplication", name: "Acadium", url, inLanguage: lang, description: word(lang, "meta.description"),
        applicationCategory: "EducationalApplication", operatingSystem: "Web, Android 7.0+", image: `${SITE}/og-${lang}.png`, publisher: org,
      },
      {
        "@type": "FAQPage", url, inLanguage: lang,
        mainEntity: [0, 6, 1, 2, 3, 4, 5].map((i) => ({
          "@type": "Question", name: word(lang, `faq.q${i}`), acceptedAnswer: { "@type": "Answer", text: word(lang, `faq.a${i}`) },
        })),
      },
    ],
  };
}

function seo(lang) {
  const url = SITE + LANGS[lang].path;
  const title = attr(word(lang, "meta.title"));
  const description = attr(word(lang, "meta.description"));
  const og = (p, c) => `<meta property="og:${p}" content="${c}" />`;
  return [
    `<link rel="canonical" href="${url}" />`,
    ...Object.entries(LANGS).map(([l, { path }]) => `<link rel="alternate" hreflang="${l}" href="${SITE}${path}" />`),
    `<link rel="alternate" hreflang="x-default" href="${SITE}/" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    og("type", "website"), og("site_name", "Acadium"), og("url", url), og("title", title), og("description", description),
    og("image", `${SITE}/og-${lang}.png`), og("image:width", 1200), og("image:height", 630), og("image:alt", title),
    og("locale", LANGS[lang].locale),
    ...Object.keys(LANGS).filter((l) => l !== lang).map((l) => og("locale:alternate", LANGS[l].locale)),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd(lang)).replace(/</g, "\\u003c")}</script>`,
  ].map((line) => `  ${line}`).join("\n");
}

function page(source, lang) {
  const setAttr = (html, data, name) =>
    html.replace(new RegExp(`<[^>]*\\s${data}="([^"]+)"[^>]*>`, "g"), (tag, key) =>
      tag.replace(new RegExp(`(\\s${name}=")[^"]*"`), (m, start) => `${start}${attr(word(lang, key))}"`));
  let html = source.replace(/(<[^>]*\sdata-i18n="([^"]+)"[^>]*>)[^<]*/g, (m, tag, key) => tag + text(word(lang, key)));
  html = setAttr(html, "data-i18n-content", "content");
  html = setAttr(html, "data-i18n-placeholder", "placeholder");
  html = setAttr(html, "data-i18n-aria-label", "aria-label");
  const block = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/;
  if (!block.test(html)) throw new Error("index.html: seo:start / seo:end belgilari yo'q");
  return html
    .replace(/<html lang="[^"]*"/, `<html lang="${lang}"`)
    .replace(block, () => `<!-- seo:start -->\n${seo(lang)}\n  <!-- seo:end -->`)
    .replace(/href="(?:\/ru|\/en)?\/about\/"/g, `href="${LANGS[lang].path}about/"`)
    .replace(/(id="leadLang" value=")[^"]*/, `$1${lang}`);
}

const source = readFileSync("index.html", "utf8");
writeFileSync("index.html", page(source, "uz"));
for (const lang of ["ru", "en"]) {
  mkdirSync(lang, { recursive: true });
  writeFileSync(`${lang}/index.html`, page(source, lang).replace("<!DOCTYPE html>", "<!DOCTYPE html>\n<!-- build-pages.mjs yasagan: qo'lda tahrirlamang -->"));
}

for (const lang of Object.keys(LANGS)) {
  const dir = `.${LANGS[lang].path}about`;
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/index.html`, aboutPage({ lang, LANGS, SITE, word, attr, text }));
}

const entry = (sub) => {
  const alternates = [...Object.entries(LANGS), ["x-default", LANGS.uz]]
    .map(([l, { path }]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${path}${sub}"/>`).join("\n");
  return Object.values(LANGS).map(({ path }) =>
    `  <url>\n    <loc>${SITE}${path}${sub}</loc>\n    <lastmod>${UPDATED}</lastmod>\n${alternates}\n  </url>`);
};
writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...entry(""), ...entry("about/")].join("\n")}
</urlset>
`);
