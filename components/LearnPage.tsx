import Link from "next/link";
import Header from "components/Header";
import Footer from "components/Footer";
import { GUIDES } from "components/guides";
import { formatDate, getPosts } from "components/blog/api";
import { type Lang, localPath } from "components/i18n";

// One "Resources" hub that lists the guides first, then the latest blog posts.
// /guides and /blog stay as they are; this page only brings them together.
export const LEARN_COPY = {
  en: {
    metaTitle: "Resources: arecanut guides and news",
    metaDescription: "Guides on arecanut grades, prices, dehusking and sorting, plus market updates and crop care news for growers and processors.",
    label: "Resources",
    title: "Arecanut guides and news",
    intro: "Plain answers on grades, prices, dehusking and sorting, plus the latest market and crop care updates.",
    guides: "Guides",
    allGuides: "All guides →",
    posts: "Latest posts",
    postsNote: "",
    allPosts: "All posts →",
    noPosts: "The first post is on its way.",
  },
  kn: {
    metaTitle: "ಮಾಹಿತಿ: ಅಡಿಕೆ ಮಾರ್ಗದರ್ಶಿಗಳು ಮತ್ತು ಸುದ್ದಿ",
    metaDescription: "ಅಡಿಕೆ ದರ್ಜೆ, ಬೆಲೆ, ಸುಲಿಯುವಿಕೆ ಮತ್ತು ವಿಂಗಡಣೆ ಕುರಿತ ಮಾರ್ಗದರ್ಶಿಗಳು, ಜೊತೆಗೆ ರೈತರು ಮತ್ತು ಸಂಸ್ಕರಣಾ ಘಟಕಗಳಿಗೆ ಮಾರುಕಟ್ಟೆ ಮತ್ತು ಬೆಳೆ ಆರೈಕೆ ಸುದ್ದಿ.",
    label: "ಮಾಹಿತಿ",
    title: "ಅಡಿಕೆ ಮಾರ್ಗದರ್ಶಿಗಳು ಮತ್ತು ಸುದ್ದಿ",
    intro: "ದರ್ಜೆ, ಬೆಲೆ, ಸುಲಿಯುವಿಕೆ ಮತ್ತು ವಿಂಗಡಣೆ ಬಗ್ಗೆ ಸರಳ ಉತ್ತರಗಳು, ಜೊತೆಗೆ ಇತ್ತೀಚಿನ ಮಾರುಕಟ್ಟೆ ಮತ್ತು ಬೆಳೆ ಆರೈಕೆ ಸುದ್ದಿ.",
    guides: "ಮಾರ್ಗದರ್ಶಿಗಳು",
    allGuides: "ಎಲ್ಲಾ ಮಾರ್ಗದರ್ಶಿಗಳು →",
    posts: "ಇತ್ತೀಚಿನ ಬರಹಗಳು",
    postsNote: "ಬ್ಲಾಗ್ ಬರಹಗಳು ಸದ್ಯ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಮಾತ್ರ.",
    allPosts: "ಎಲ್ಲಾ ಬರಹಗಳು →",
    noPosts: "ಮೊದಲ ಬರಹ ಶೀಘ್ರದಲ್ಲೇ.",
  },
};

export default async function LearnPage({ lang }: { lang: Lang }) {
  const t = LEARN_COPY[lang];
  const posts = (await getPosts()).slice(0, 6);

  return (
    <div lang={lang}>
      <Header lang={lang} switchHref={localPath(lang === "en" ? "kn" : "en", "/resources")} />
      <main className="section-padding bg-background">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <p className="label-text">{t.label}</p>
          <h1 className="mt-3 font-sora text-4xl font-bold text-primary md:text-5xl">{t.title}</h1>
          <p className="mt-5 max-w-2xl text-xl font-light leading-relaxed text-muted-text">{t.intro}</p>

          <section className="mt-14">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-sora text-2xl font-semibold text-body-text">{t.guides}</h2>
              <Link href={localPath(lang, "/guides")} className="text-sm font-medium text-primary hover:underline">
                {t.allGuides}
              </Link>
            </div>
            <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {GUIDES[lang].map((g) => (
                <li key={g.slug} className="card p-6">
                  <Link href={localPath(lang, `/guides/${g.slug}`)} className="font-sora text-lg font-semibold text-body-text hover:text-primary">
                    {g.title}
                  </Link>
                  <p className="mt-2 font-light leading-relaxed text-muted-text">{g.description}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-16">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-sora text-2xl font-semibold text-body-text">{t.posts}</h2>
              <Link href="/blog" className="text-sm font-medium text-primary hover:underline">
                {t.allPosts}
              </Link>
            </div>
            {t.postsNote && <p className="mt-2 text-sm text-muted-text">{t.postsNote}</p>}
            {posts.length === 0 ? (
              <p className="mt-6 text-muted-text">{t.noPosts}</p>
            ) : (
              <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                {posts.map((post) => (
                  <li key={post.slug} className="card p-6">
                    <p className="font-dm-mono text-xs uppercase tracking-wider text-muted-text">{formatDate(post.publishedAt)}</p>
                    <Link href={`/blog/${post.slug}`} className="mt-2 block font-sora text-lg font-semibold text-body-text hover:text-primary">
                      {post.title}
                    </Link>
                    <p className="mt-2 font-light leading-relaxed text-muted-text">{post.excerpt}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </main>
      <Footer lang={lang} />
    </div>
  );
}
