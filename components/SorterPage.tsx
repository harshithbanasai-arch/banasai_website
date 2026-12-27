import Link from "next/link";
import Image from "next/image";
import Header from "components/Header";
import Footer from "components/Footer";
import { SORTER_NAME, SORTER_COPY } from "components/sorter";
import { type Lang, localPath } from "components/i18n";

const SITE_URL = "https://www.banas-ai.com";

const GUIDE_LINK = {
  en: { lead: "Want the background?", text: "Why fibre stays on fresh arecanut after dehusking" },
  kn: { lead: "ಹಿನ್ನೆಲೆ ತಿಳಿಯಬೇಕೇ?", text: "ಸುಲಿದ ನಂತರ ಹಸಿ ಅಡಿಕೆಯಲ್ಲಿ ನಾರು ಏಕೆ ಉಳಿಯುತ್ತದೆ" },
};

// The Banas Areca Sorter page, shared by /areca-sorter (English) and /kn/areca-sorter (Kannada).
export default function SorterPage({ lang }: { lang: Lang }) {
  const t = SORTER_COPY[lang];
  const pageUrl = `${SITE_URL}${localPath(lang, "/areca-sorter")}`;
  const waitlistHref = localPath(lang, "/contact?interest=sorter");

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: SORTER_NAME,
    description: t.summary,
    url: pageUrl,
    inLanguage: lang,
    image: `${SITE_URL}/images/areca-fibre-vs-clean.jpg`,
    category: "Agricultural sorting machine",
    brand: { "@type": "Brand", name: "Banas AI" },
    manufacturer: {
      "@type": "Organization",
      name: "Banas AI",
      legalName: "Banas Intelligence Private Limited",
      url: SITE_URL,
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: t.faq.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <div lang={lang}>
      <Header lang={lang} switchHref={localPath(lang === "en" ? "kn" : "en", "/areca-sorter")} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <main className="bg-background">
        <section className="section-padding hero-bg">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:px-8 md:grid-cols-[3fr_2fr]">
            <div>
              <p className="label-text">{t.status}</p>
              <h1 className="mt-3 font-sora text-4xl font-bold text-primary md:text-5xl">{t.title}</h1>
              <p className="mt-6 text-xl font-light leading-relaxed text-muted-text">{t.summary}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href={waitlistHref} className="btn-primary">
                  {t.waitlist}
                </Link>
                <a href="#faq" className="btn-secondary">
                  {t.questions}
                </a>
              </div>
            </div>
            <Image
              src="/images/areca-fibre-vs-clean.jpg"
              alt={t.heroImageAlt}
              width={900}
              height={1377}
              priority
              sizes="(min-width: 768px) 40vw, 100vw"
              className="mx-auto max-h-[520px] w-auto rounded-card"
            />
          </div>
        </section>

        <section className="section-padding bg-surface">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <h2 className="font-sora text-3xl font-semibold text-body-text">{t.pointsTitle}</h2>
            <div className="mt-10 grid grid-cols-1 items-start gap-8 md:grid-cols-2">
              <figure>
                <Image
                  src="/images/areca-fibre-nut.jpg"
                  alt={t.fibreAlt}
                  width={1080}
                  height={900}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="h-auto w-full rounded-card"
                />
                <figcaption className="mt-3 text-sm text-muted-text">{t.fibreCaption}</figcaption>
              </figure>
              <div className="grid grid-cols-1 gap-4">
                {t.points.map(({ title, body }) => (
                  <div key={title} className="card bg-background p-6">
                    <h3 className="font-sora text-xl font-semibold text-body-text">{title}</h3>
                    <p className="mt-2 font-light leading-relaxed text-muted-text">{body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-background">
          <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 px-5 sm:px-8 md:grid-cols-2">
            <div>
              <h2 className="font-sora text-3xl font-semibold text-body-text">{t.fitsTitle}</h2>
              <p className="mt-4 text-lg font-light leading-relaxed text-muted-text">{t.fitsBody}</p>
            </div>
            <figure>
              <Image
                src="/images/areca-dehusker-output.jpg"
                alt={t.dehuskerAlt}
                width={1200}
                height={1200}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="h-auto max-h-[460px] w-full rounded-card object-cover"
              />
              <figcaption className="mt-3 text-sm text-muted-text">{t.dehuskerCaption}</figcaption>
            </figure>
          </div>
        </section>

        <section id="faq" className="section-padding bg-surface">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <h2 className="font-sora text-3xl font-semibold text-body-text">{t.faqTitle}</h2>
            <dl className="mt-8 space-y-6">
              {t.faq.map(({ question, answer }) => (
                <div key={question} className="card p-6">
                  <dt className="font-sora text-lg font-semibold text-body-text">{question}</dt>
                  <dd className="mt-2 font-light leading-relaxed text-muted-text">{answer}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-10 text-muted-text">
              {t.closing}{" "}
              <Link href={waitlistHref} className="font-medium text-primary underline">
                {t.closingLink}
              </Link>
            </p>
            <p className="mt-4 text-muted-text">
              {GUIDE_LINK[lang].lead}{" "}
              <Link href={localPath(lang, "/guides/fresh-arecanut-fibre-after-dehusking")} className="font-medium text-primary underline">
                {GUIDE_LINK[lang].text}
              </Link>
            </p>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </div>
  );
}
