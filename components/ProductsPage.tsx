import Link from "next/link";
import Image from "next/image";
import Header from "components/Header";
import Footer from "components/Footer";
import { INTEL_URL } from "components/nav";
import { type Lang, localPath } from "components/i18n";

// Products overview at /products and /kn/products. Outcome-only copy (no mechanisms, hardware, accuracy or prices).
export const PRODUCTS_COPY = {
  en: {
    metaTitle: "Products: AI sorter for fresh arecanut and free market forecasts",
    metaDescription: "Banas AI products: the Banas Areca Sorter for fresh arecanut after dehusking, and Banas Intelligence, free arecanut market forecasts.",
    label: "Products",
    title: "What we build",
    intro: "AI for agri-food processing, starting with arecanut: a sorter for processing lines and free market forecasts for growers.",
    sorterTag: "In development · Waitlist open",
    sorterTitle: "Banas Areca Sorter",
    sorterBody: "An AI sorter for fresh arecanut right after dehusking. Clean nuts go on to boiling, fibre nuts go to peeling, and rejects come out, so workers peel instead of checking every nut.",
    sorterCta: "See the sorter",
    sorterAlt: "Fresh arecanut with fibre left on and clean nuts",
    intelTag: "Live · Free",
    intelTitle: "Banas Intelligence",
    intelBody: "Free arecanut market forecasts. It reads weather, market arrivals, news, policy and price trends together, to help growers decide when to sell or hold.",
    intelCta: "Use it free",
    intelAlt: "Banas Intelligence chart of arecanut prices",
  },
  kn: {
    metaTitle: "ಉತ್ಪನ್ನಗಳು: ಹಸಿ ಅಡಿಕೆಗೆ AI ವಿಂಗಡಣೆ ಯಂತ್ರ ಮತ್ತು ಉಚಿತ ಮಾರುಕಟ್ಟೆ ಮುನ್ಸೂಚನೆ",
    metaDescription: "Banas AI ಉತ್ಪನ್ನಗಳು: ಸುಲಿದ ಹಸಿ ಅಡಿಕೆಗೆ Banas Areca Sorter, ಮತ್ತು ಉಚಿತ ಅಡಿಕೆ ಮಾರುಕಟ್ಟೆ ಮುನ್ಸೂಚನೆ Banas Intelligence.",
    label: "ಉತ್ಪನ್ನಗಳು",
    title: "ನಾವು ತಯಾರಿಸುವುದು",
    intro: "ಕೃಷಿ ಆಹಾರ ಸಂಸ್ಕರಣೆಗೆ AI, ಅಡಿಕೆಯಿಂದ ಆರಂಭ: ಸಂಸ್ಕರಣಾ ಘಟಕಗಳಿಗೆ ವಿಂಗಡಣೆ ಯಂತ್ರ ಮತ್ತು ಬೆಳೆಗಾರರಿಗೆ ಉಚಿತ ಮಾರುಕಟ್ಟೆ ಮುನ್ಸೂಚನೆ.",
    sorterTag: "ಅಭಿವೃದ್ಧಿಯಲ್ಲಿದೆ · ಕಾಯುವ ಪಟ್ಟಿ ತೆರೆದಿದೆ",
    sorterTitle: "Banas Areca Sorter",
    sorterBody: "ಸುಲಿದ ತಕ್ಷಣದ ಹಸಿ ಅಡಿಕೆಗೆ AI ವಿಂಗಡಣೆ ಯಂತ್ರ. ಸ್ವಚ್ಛ ಅಡಿಕೆ ಬೇಯಿಸಲು, ನಾರು ಅಡಿಕೆ ಸುಲಿಯಲು, ತಿರಸ್ಕೃತ ಅಡಿಕೆ ಹೊರಗೆ. ಆಗ ಕೆಲಸಗಾರರು ಪ್ರತಿ ಅಡಿಕೆ ನೋಡುವ ಬದಲು ಸುಲಿಯುತ್ತಾರೆ.",
    sorterCta: "ಯಂತ್ರ ನೋಡಿ",
    sorterAlt: "ನಾರು ಉಳಿದ ಮತ್ತು ಸ್ವಚ್ಛ ಹಸಿ ಅಡಿಕೆ",
    intelTag: "ಲೈವ್ · ಉಚಿತ",
    intelTitle: "Banas Intelligence",
    intelBody: "ಉಚಿತ ಅಡಿಕೆ ಮಾರುಕಟ್ಟೆ ಮುನ್ಸೂಚನೆ. ಹವಾಮಾನ, ಮಾರುಕಟ್ಟೆ ಆವಕ, ಸುದ್ದಿ, ನೀತಿ ಮತ್ತು ಬೆಲೆ ಏರಿಳಿತವನ್ನು ಒಟ್ಟಿಗೆ ಓದಿ, ಯಾವಾಗ ಮಾರಬೇಕು ಅಥವಾ ಇಡಬೇಕು ಎಂದು ನಿರ್ಧರಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
    intelCta: "ಉಚಿತವಾಗಿ ಬಳಸಿ",
    intelAlt: "ಅಡಿಕೆ ಬೆಲೆಯ Banas Intelligence ಚಾರ್ಟ್",
  },
};

export default function ProductsPage({ lang }: { lang: Lang }) {
  const t = PRODUCTS_COPY[lang];
  return (
    <div lang={lang}>
      <Header lang={lang} switchHref={localPath(lang === "en" ? "kn" : "en", "/products")} />
      <main className="section-padding bg-background">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="label-text">{t.label}</p>
          <h1 className="mt-3 font-sora text-4xl font-bold text-primary md:text-5xl">{t.title}</h1>
          <p className="mt-5 max-w-2xl text-xl font-light leading-relaxed text-muted-text">{t.intro}</p>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            <article className="card flex flex-col overflow-hidden">
              <Image src="/images/areca-fibre-vs-clean.jpg" alt={t.sorterAlt} width={900} height={1377} sizes="(min-width: 768px) 50vw, 100vw" className="h-64 w-full object-cover" />
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <p className="label-text">{t.sorterTag}</p>
                <h2 className="mt-2 font-sora text-2xl font-semibold text-body-text">{t.sorterTitle}</h2>
                <p className="mt-3 flex-1 font-light leading-relaxed text-muted-text">{t.sorterBody}</p>
                <Link href={localPath(lang, "/areca-sorter")} className="btn-primary mt-6 self-start">
                  {t.sorterCta}
                </Link>
              </div>
            </article>
            <article className="card flex flex-col overflow-hidden">
              <Image src="/images/intel-price-chart.jpg" alt={t.intelAlt} width={1200} height={800} sizes="(min-width: 768px) 50vw, 100vw" className="h-64 w-full object-cover object-top" />
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <p className="label-text">{t.intelTag}</p>
                <h2 className="mt-2 font-sora text-2xl font-semibold text-body-text">{t.intelTitle}</h2>
                <p className="mt-3 flex-1 font-light leading-relaxed text-muted-text">{t.intelBody}</p>
                <a href={INTEL_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary mt-6 self-start">
                  {t.intelCta} ↗
                </a>
              </div>
            </article>
          </div>
        </div>
      </main>
      <Footer lang={lang} />
    </div>
  );
}
