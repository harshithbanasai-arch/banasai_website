import type { Metadata } from "next";
import Link from "next/link";
import Header from "components/Header";
import Footer from "components/Footer";
import { GUIDES } from "components/guides";

export const metadata: Metadata = {
  title: "Arecanut guides for farmers and processors",
  description:
    "Plain guides on arecanut grades, prices, dehusking and sorting, written for farmers and processors in Karnataka.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <>
      <Header />
      <main className="section-padding bg-background">
        <div className="mx-auto max-w-3xl px-4 sm:px-8">
          <p className="label-text">Guides</p>
          <h1 className="mt-3 font-sora text-4xl font-bold text-primary md:text-5xl">Arecanut guides</h1>
          <p className="mt-5 text-xl font-light leading-relaxed text-muted-text">
            Plain answers on grades, prices, dehusking and sorting, for farmers and processors.
          </p>
          <ul className="mt-10 space-y-6">
            {GUIDES.map((g) => (
              <li key={g.slug} className="card p-6">
                <Link href={`/guides/${g.slug}`} className="font-sora text-xl font-semibold text-body-text hover:text-primary">
                  {g.title}
                </Link>
                <p className="mt-2 font-light leading-relaxed text-muted-text">{g.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
