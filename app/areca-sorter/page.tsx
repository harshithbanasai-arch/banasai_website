import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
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
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:px-8 md:grid-cols-[3fr_2fr]">
            <div>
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
            <Image
              src="/images/areca-fibre-vs-clean.jpg"
              alt="Fresh arecanut with fibre left on (top) and clean nuts (bottom)"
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
            <h2 className="font-sora text-3xl font-semibold text-body-text">What it does for your line</h2>
            <div className="mt-10 grid grid-cols-1 items-start gap-8 md:grid-cols-2">
              <figure>
                <Image
                  src="/images/areca-fibre-nut.jpg"
                  alt="A fresh arecanut with fibre still on after dehusking"
                  width={1080}
                  height={900}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="w-full h-auto rounded-card"
                />
                <figcaption className="mt-3 text-sm text-muted-text">
                  A nut with fibre left on after dehusking. Today workers find these by hand.
                </figcaption>
              </figure>
              <div className="grid grid-cols-1 gap-4">
                {sorterPoints.map(({ title, body }) => (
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
              <h2 className="font-sora text-3xl font-semibold text-body-text">Where it fits</h2>
              <p className="mt-4 text-lg font-light leading-relaxed text-muted-text">
                The sorter sits right after your dehusker. Today nuts and husk come out together and workers pick
                through them by hand. With the sorter, clean nuts move on to boiling and only the nuts that need
                peeling reach your workers.
              </p>
            </div>
            <figure>
              <Image
                src="/images/areca-dehusker-output.jpg"
                alt="Fresh arecanut and husk coming out of a dehusker"
                width={1200}
                height={1200}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="w-full h-auto max-h-[460px] object-cover rounded-card"
              />
              <figcaption className="mt-3 text-sm text-muted-text">
                Nuts and husk straight off a dehusker.
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="faq" className="section-padding bg-surface">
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
