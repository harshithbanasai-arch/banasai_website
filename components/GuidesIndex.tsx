import Link from "next/link";
import Header from "components/Header";
import Footer from "components/Footer";
import { GUIDES } from "components/guides";
import { GUIDE_UI } from "components/GuidePage";
import { type Lang, localPath } from "components/i18n";

export default function GuidesIndex({ lang }: { lang: Lang }) {
  const t = GUIDE_UI[lang];
  return (
    <div lang={lang}>
      <Header lang={lang} switchHref={localPath(lang === "en" ? "kn" : "en", "/guides")} />
      <main className="section-padding bg-background">
        <div className="mx-auto max-w-3xl px-4 sm:px-8">
          <p className="label-text">{t.indexLabel}</p>
          <h1 className="mt-3 font-sora text-4xl font-bold text-primary md:text-5xl">{t.indexTitle}</h1>
          <p className="mt-5 text-xl font-light leading-relaxed text-muted-text">{t.indexIntro}</p>
          <ul className="mt-10 space-y-6">
            {GUIDES[lang].map((g) => (
              <li key={g.slug} className="card p-6">
                <Link href={localPath(lang, `/guides/${g.slug}`)} className="font-sora text-xl font-semibold text-body-text hover:text-primary">
                  {g.title}
                </Link>
                <p className="mt-2 font-light leading-relaxed text-muted-text">{g.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer lang={lang} />
    </div>
  );
}
