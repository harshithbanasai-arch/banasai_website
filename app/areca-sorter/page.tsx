import type { Metadata } from "next";
import Link from "next/link";
import Header from "components/Header";
import Footer from "components/Footer";
import { SORTER_NAME, SORTER_SUMMARY, sorterFaq, sorterPoints } from "components/sorter";

const SITE_URL = "https://www.banas-ai.com";
const PAGE_URL = `${SITE_URL}/areca-sorter`;

export const metadata: Metadata = {
  title: "AI sorter for fresh arecanut after dehusking",
  description:
    "The Banas Areca Sorter sorts fresh arecanut after dehusking: clean nuts on to boiling, fibre nuts to peeling, rejects out. In development, waitlist open.",
  alternates: { canonical: "/areca-sorter" },
  openGraph: {
    title: "Banas Areca Sorter: AI sorter for fresh arecanut",
    description: "Clean nuts on, fibre nuts to peeling, rejects out. In development, waitlist open.",
    url: PAGE_URL,
  },
};

const productJsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: SORTER_NAME,
  description: SORTER_SUMMARY,
  url: PAGE_URL,
  image: `${SITE_URL}/og-image.png`,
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
  mainEntity: sorterFaq.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export default function ArecaSorterPage() {
  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <main className="bg-background">
        <section className="section-padding hero-bg">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <p className="label-text">In development · Waitlist open</p>
            <h1 className="mt-3 font-sora text-4xl font-bold text-primary md:text-5xl">
              AI sorter for fresh arecanut
            </h1>
            <p className="mt-6 text-xl font-light leading-relaxed text-muted-text">{SORTER_SUMMARY}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact?interest=sorter" className="btn-primary">
                Join the sorter waitlist
              </Link>
              <a href="#faq" className="btn-secondary">
                Common questions
              </a>
            </div>
          </div>
        </section>

        <section className="section-padding bg-surface">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <h2 className="font-sora text-3xl font-semibold text-body-text">What it does for your line</h2>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {sorterPoints.map(({ title, body }) => (
                <div key={title} className="card bg-background p-6">
                  <h3 className="font-sora text-xl font-semibold text-body-text">{title}</h3>
                  <p className="mt-2 font-light leading-relaxed text-muted-text">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="section-padding bg-background">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <h2 className="font-sora text-3xl font-semibold text-body-text">Common questions</h2>
            <dl className="mt-8 space-y-6">
              {sorterFaq.map(({ question, answer }) => (
                <div key={question} className="card p-6">
                  <dt className="font-sora text-lg font-semibold text-body-text">{question}</dt>
                  <dd className="mt-2 font-light leading-relaxed text-muted-text">{answer}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-10 text-muted-text">
              Run a processing unit and want to see it first?{" "}
              <Link href="/contact?interest=sorter" className="font-medium text-primary underline">
                Join the waitlist
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
