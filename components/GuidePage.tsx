import Link from "next/link";
import Header from "components/Header";
import Footer from "components/Footer";
import { GUIDES, type Guide, type GuideBlock } from "components/guides";
import { type Lang, localPath } from "components/i18n";

const SITE_URL = "https://www.banas-ai.com";
const INTEL_URL = "https://banas-intel-api-1083326444190.asia-south1.run.app/";

export const GUIDE_UI = {
  en: {
    indexLabel: "Guides",
    indexTitle: "Arecanut guides",
    indexIntro: "Plain answers on grades, prices, dehusking and sorting, for farmers and processors.",
    indexMetaTitle: "Arecanut guides for farmers and processors",
    indexMetaDescription: "Plain guides on arecanut grades, prices, dehusking and sorting, written for farmers and processors in Karnataka.",
    allGuides: "← All guides",
    updated: "Updated",
    shortAnswer: "Short answer",
    faq: "Common questions",
    next: "Next steps",
    sorterLine: "sorts fresh arecanut right after dehusking. Waitlist open.",
    intelLine: "shows arecanut prices and trends, free.",
    sources: "Sources",
    locale: "en-GB",
  },
  kn: {
    indexLabel: "ಮಾರ್ಗದರ್ಶಿಗಳು",
    indexTitle: "ಅಡಿಕೆ ಮಾರ್ಗದರ್ಶಿಗಳು",
    indexIntro: "ರೈತರು ಮತ್ತು ಸಂಸ್ಕರಣಾ ಘಟಕಗಳಿಗೆ ದರ್ಜೆ, ಬೆಲೆ, ಸುಲಿಯುವಿಕೆ ಮತ್ತು ವಿಂಗಡಣೆ ಬಗ್ಗೆ ಸರಳ ಉತ್ತರಗಳು.",
    indexMetaTitle: "ರೈತರು ಮತ್ತು ಸಂಸ್ಕರಣಾ ಘಟಕಗಳಿಗೆ ಅಡಿಕೆ ಮಾರ್ಗದರ್ಶಿಗಳು",
    indexMetaDescription: "ಕರ್ನಾಟಕದ ರೈತರು ಮತ್ತು ಸಂಸ್ಕರಣಾ ಘಟಕಗಳಿಗೆ ಅಡಿಕೆ ದರ್ಜೆ, ಬೆಲೆ, ಸುಲಿಯುವಿಕೆ ಮತ್ತು ವಿಂಗಡಣೆ ಕುರಿತ ಸರಳ ಮಾರ್ಗದರ್ಶಿಗಳು.",
    allGuides: "← ಎಲ್ಲಾ ಮಾರ್ಗದರ್ಶಿಗಳು",
    updated: "ನವೀಕರಿಸಿದ ದಿನಾಂಕ",
    shortAnswer: "ಚಿಕ್ಕ ಉತ್ತರ",
    faq: "ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು",
    next: "ಮುಂದಿನ ಹೆಜ್ಜೆಗಳು",
    sorterLine: "ಸುಲಿದ ತಕ್ಷಣ ಹಸಿ ಅಡಿಕೆಯನ್ನು ವಿಂಗಡಿಸುತ್ತದೆ. ಕಾಯುವ ಪಟ್ಟಿ ತೆರೆದಿದೆ.",
    intelLine: "ಅಡಿಕೆ ಬೆಲೆ ಮತ್ತು ಏರಿಳಿತವನ್ನು ಉಚಿತವಾಗಿ ತೋರಿಸುತ್ತದೆ.",
    sources: "ಮೂಲಗಳು",
    locale: "kn-IN",
  },
};

function formatDate(iso: string, locale: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

function Block({ block }: { block: GuideBlock }) {
  if (block.type === "p") return <p className="mt-4 text-lg leading-relaxed text-body-text">{block.text}</p>;
  if (block.type === "list")
    return (
      <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-relaxed text-body-text">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  return (
    <figure className="mt-6 overflow-x-auto">
      <table className="w-full border-collapse text-left text-base">
        <thead>
          <tr>
            {block.head.map((h, i) => (
              <th key={i} className="border-b-2 border-border px-3 py-2 font-sora font-semibold text-body-text">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) => (
                <td key={c} className={`border-b border-border px-3 py-2 ${c === 0 ? "font-medium text-body-text" : "text-muted-text"}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {block.caption && <figcaption className="mt-2 text-sm text-muted-text">{block.caption}</figcaption>}
    </figure>
  );
}

export default function GuidePage({ guide, lang }: { guide: Guide; lang: Lang }) {
  const t = GUIDE_UI[lang];
  const url = `${SITE_URL}${localPath(lang, `/guides/${guide.slug}`)}`;
  const others = GUIDES[lang].filter((g) => g.slug !== guide.slug);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.published,
    dateModified: guide.updated,
    mainEntityOfPage: url,
    inLanguage: lang,
    author: { "@type": "Organization", name: "Banas AI", url: SITE_URL },
    publisher: { "@type": "Organization", name: "Banas AI", legalName: "Banas Intelligence Private Limited", url: SITE_URL },
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: guide.faq.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <div lang={lang}>
      <Header lang={lang} switchHref={localPath(lang === "en" ? "kn" : "en", `/guides/${guide.slug}`)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <main className="section-padding bg-background">
        <article className="mx-auto max-w-3xl px-4 sm:px-8">
          <Link href={localPath(lang, "/guides")} className="text-sm text-muted-text hover:text-primary">
            {t.allGuides}
          </Link>
          <div className="mt-6 rounded-card border border-border bg-white px-5 py-8 sm:px-10 sm:py-12 md:px-14">
            <p className="font-dm-mono text-xs uppercase tracking-wider text-muted-text">{t.updated} {formatDate(guide.updated, t.locale)} · Banas AI</p>
            <h1 className="mt-3 font-sora text-3xl font-bold leading-tight text-primary md:text-4xl">{guide.title}</h1>
            <div className="mt-6 rounded-card bg-surface p-5">
              <p className="font-sora text-sm font-semibold uppercase tracking-wide text-muted-text">{t.shortAnswer}</p>
              <p className="mt-2 text-lg leading-relaxed text-body-text">{guide.shortAnswer}</p>
            </div>

            {guide.sections.map((section) => (
              <section key={section.heading} className="mt-10">
                <h2 className="font-sora text-2xl font-semibold text-body-text">{section.heading}</h2>
                {section.blocks.map((block, i) => (
                  <Block key={i} block={block} />
                ))}
              </section>
            ))}

            <section className="mt-10">
              <h2 className="font-sora text-2xl font-semibold text-body-text">{t.faq}</h2>
              <dl className="mt-4 space-y-5">
                {guide.faq.map(({ question, answer }) => (
                  <div key={question}>
                    <dt className="font-sora text-lg font-semibold text-body-text">{question}</dt>
                    <dd className="mt-1 text-lg leading-relaxed text-muted-text">{answer}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="mt-10 rounded-card bg-surface p-6">
              <h2 className="font-sora text-xl font-semibold text-body-text">{t.next}</h2>
              <ul className="mt-3 space-y-2 text-lg">
                <li>
                  <Link href={localPath(lang, "/areca-sorter")} className="font-medium text-primary underline">
                    Banas Areca Sorter
                  </Link>{" "}
                  <span className="text-muted-text">{t.sorterLine}</span>
                </li>
                <li>
                  <a href={INTEL_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline">
                    Banas Intelligence
                  </a>{" "}
                  <span className="text-muted-text">{t.intelLine}</span>
                </li>
                {others.map((g) => (
                  <li key={g.slug}>
                    <Link href={localPath(lang, `/guides/${g.slug}`)} className="font-medium text-primary underline">
                      {g.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-10 border-t border-border pt-6">
              <h2 className="font-sora text-sm font-semibold uppercase tracking-wide text-muted-text">{t.sources}</h2>
              <ul className="mt-2 space-y-1 text-sm text-muted-text">
                {guide.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </article>
      </main>
      <Footer lang={lang} />
    </div>
  );
}
