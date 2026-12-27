import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "components/Header";
import Footer from "components/Footer";
import { GUIDES, getGuide, type GuideBlock } from "components/guides";

const SITE_URL = "https://www.banas-ai.com";
const INTEL_URL = "https://banas-intel-api-1083326444190.asia-south1.run.app/";

type Params = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const guide = getGuide(params.slug);
  if (!guide) return {};
  return {
    title: guide.metaTitle,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      type: "article",
      url: `/guides/${guide.slug}`,
      title: guide.title,
      description: guide.description,
      publishedTime: guide.published,
      modifiedTime: guide.updated,
    },
  };
}

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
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

export default function GuidePage({ params }: Params) {
  const guide = getGuide(params.slug);
  if (!guide) notFound();
  const url = `${SITE_URL}/guides/${guide.slug}`;
  const others = GUIDES.filter((g) => g.slug !== guide.slug);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.published,
    dateModified: guide.updated,
    mainEntityOfPage: url,
    inLanguage: "en",
    author: { "@type": "Organization", name: "Banas AI", url: SITE_URL },
    publisher: { "@type": "Organization", name: "Banas AI", legalName: "Banas Intelligence Private Limited", url: SITE_URL },
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faq.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <main className="section-padding bg-background">
        <article className="mx-auto max-w-3xl px-4 sm:px-8">
          <Link href="/guides" className="text-sm text-muted-text hover:text-primary">
            ← All guides
          </Link>
          <div className="mt-6 rounded-card border border-border bg-white px-5 py-8 sm:px-10 sm:py-12 md:px-14">
            <p className="font-dm-mono text-xs uppercase tracking-wider text-muted-text">Updated {formatDate(guide.updated)} · Banas AI</p>
            <h1 className="mt-3 font-sora text-3xl font-bold leading-tight text-primary md:text-4xl">{guide.title}</h1>
            <div className="mt-6 rounded-card bg-surface p-5">
              <p className="font-sora text-sm font-semibold uppercase tracking-wide text-muted-text">Short answer</p>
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
              <h2 className="font-sora text-2xl font-semibold text-body-text">Common questions</h2>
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
              <h2 className="font-sora text-xl font-semibold text-body-text">Next steps</h2>
              <ul className="mt-3 space-y-2 text-lg">
                <li>
                  <Link href="/areca-sorter" className="font-medium text-primary underline">
                    Banas Areca Sorter
                  </Link>{" "}
                  <span className="text-muted-text">sorts fresh arecanut right after dehusking. Waitlist open.</span>
                </li>
                <li>
                  <a href={INTEL_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline">
                    Banas Intelligence
                  </a>{" "}
                  <span className="text-muted-text">shows arecanut prices and trends, free.</span>
                </li>
                {others.map((g) => (
                  <li key={g.slug}>
                    <Link href={`/guides/${g.slug}`} className="font-medium text-primary underline">
                      {g.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-10 border-t border-border pt-6">
              <h2 className="font-sora text-sm font-semibold uppercase tracking-wide text-muted-text">Sources</h2>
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
      <Footer />
    </>
  );
}
