import Header from "components/Header";
import Footer from "components/Footer";
import Accordion from "components/Accordion";
import {
  HomeHero,
  HomeProblem,
  HomeProduct,
  HomeStrip,
  HomeApproach,
  HomeIntel,
  HomeTeam,
  HomeCta,
} from "components/HomeSections";
import { faqByLang } from "components/faq";
import type { Lang } from "components/i18n";

const COPY = {
  en: {
    faqHeading: "Common questions",
    faqIntro: "Answers about the Areca Sorter, the waitlist, our team and Banas Intelligence.",
  },
  kn: {
    faqHeading: "ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು",
    faqIntro: "Areca Sorter, ಕಾಯುವ ಪಟ್ಟಿ, ನಮ್ಮ ತಂಡ ಮತ್ತು Banas Intelligence ಬಗ್ಗೆ ಉತ್ತರಗಳು.",
  },
};

interface HomePageProps {
  lang: Lang;
  // The same page in the other language, for the header switch.
  switchHref: string;
}

// The homepage, shared by / (English) and /kn (Kannada). To add, remove or
// reorder a section, edit the stack below.
export default function HomePage({ lang, switchHref }: HomePageProps) {
  const t = COPY[lang];
  const faq = faqByLang[lang];
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: faq.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <div lang={lang} className="flex flex-col min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Header lang={lang} switchHref={switchHref} />
      <main>
        <HomeHero lang={lang} />
        <HomeProblem lang={lang} />
        <HomeProduct lang={lang} />
        <HomeStrip lang={lang} />
        <HomeApproach lang={lang} />
        <HomeTeam lang={lang} />
        <HomeIntel lang={lang} />
        <section id="faq" className="bg-surface py-24 md:py-32">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-[2fr_3fr]">
            <div>
              <h2 className="font-sora text-3xl font-semibold text-body-text sm:text-4xl">{t.faqHeading}</h2>
              <p className="mt-4 font-inter text-lg font-light text-muted-text">{t.faqIntro}</p>
            </div>
            <Accordion
              items={faq.map(({ question, answer }) => ({ title: question, content: <p>{answer}</p> }))}
            />
          </div>
        </section>
        <HomeCta lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  );
}