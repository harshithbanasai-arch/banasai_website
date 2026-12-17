import Header from "components/Header";
import Section from "components/Section";
import Footer from "components/Footer";
import Accordion from "components/Accordion";
import {
  HomeHero,
  HomeProblem,
  HomeProduct,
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
        <HomeApproach lang={lang} />
        <HomeIntel lang={lang} />
        <HomeTeam lang={lang} />
        <Section
          leftHalf={
            <Accordion
              items={faq.map(({ question, answer }) => ({ title: question, content: <p>{answer}</p> }))}
            />
          }
          rightHalf={
            <div className="flex flex-col justify-end">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-body-text mb-4 font-sora font-semibold">
                {t.faqHeading}
              </h2>
              <p className="text-xl font-light text-muted-text font-inter">
                {t.faqIntro}
              </p>
            </div>
          }
        />
        <HomeCta lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  );
}