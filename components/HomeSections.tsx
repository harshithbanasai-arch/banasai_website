import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { WHATSAPP_COMMUNITY_URL } from "./community";
import { type Lang, localPath } from "./i18n";

// Homepage sections for the physical AI layout. English and Kannada copy sit
// side by side. Rule: say what the machines do for the customer, never how
// they work (no mechanisms, hardware, models, accuracy figures or prices).

// For now the live product is the Cloud Run deployment; switch to https://intel.banas-ai.com/ when live.
const INTEL_URL = "https://banas-intel-api-1083326444190.asia-south1.run.app/";

const COPY = {
  en: {
    heroEyebrow: "Physical AI · Food processing",
    heroTitle: "Physical AI for food processing",
    heroBody:
      "We build machines that check every item on a processing line and sort it as it moves. Our first machine sorts fresh arecanut straight after dehusking.",
    heroWaitlist: "Join the sorter waitlist",
    heroSorter: "See the Areca Sorter",
    heroNote: "Member of NVIDIA Inception",
    heroImageAlt: "Fresh arecanut with fibre left on, next to clean nuts",

    problemEyebrow: "The problem",
    problemTitle: "Food lines still run on human eyes",
    problemBody:
      "After dehusking, workers check fresh arecanut by hand, nut by nut, for the whole shift. It is slow, tiring work, and mistakes reach the buyer.",
    problemPoints: [
      { title: "Checked by hand", body: "Every nut passes under a worker's eyes and hands." },
      { title: "Varies by shift", body: "Quality depends on who is checking and how long they have worked." },
      { title: "No record", body: "Nobody knows how much good produce was lost or what went to the buyer." },
    ],

    productEyebrow: "Flagship product",
    productTitle: "Banas Areca Sorter",
    productBody:
      "An AI sorter for fresh arecanut, right after dehusking. Clean nuts go straight on to boiling. Nuts with fibre left on go to peeling, and cracked or rotten nuts come off.",
    productPoints: ["Every nut checked, not a sample", "Less hand inspection after the dehusker", "Three clear streams: clean, peel, reject"],
    productStatus: "In development · Waitlist open",
    productCta: "See the Areca Sorter",
    productImageAlt: "Fresh arecanut and husk coming out of a dehusker",

    approachEyebrow: "How we build",
    approachTitle: "Built on real lines, with the people who run them",
    approach: [
      { title: "Real line data", body: "We collect our data on working processing lines in Karnataka, not in a lab." },
      { title: "Built with processors", body: "Each machine is shaped with the processors who will run it every day." },
      { title: "Made for the shop floor", body: "Built for dust, heat, husk and long harvest shifts." },
    ],

    roadmapEyebrow: "Where we are going",
    roadmapTitle: "One line at a time",
    roadmap: [
      { tag: "Now", title: "Areca Sorter", body: "In development with arecanut processors in Karnataka." },
      { tag: "Next", title: "More produce lines", body: "The same approach for other crops that are still sorted by hand." },
      { tag: "Later", title: "Lines worldwide", body: "Machines for processors in India and abroad." },
    ],

    intelEyebrow: "Free for the community",
    intelTitle: "Banas Intelligence",
    intelBody:
      "Our free market tool for the arecanut community. It reads weather, arrivals, news, policy and trade data and shows where prices are heading.",
    intelCta: "Use Banas Intelligence free",
    intelCommunity: "Join the WhatsApp community",
    intelImageAlt: "Banas Intelligence chart of arecanut prices against the 2-year normal",

    teamEyebrow: "Team",
    teamTitle: "Engineering in Dublin. Field work in Karnataka.",
    team: [
      "Banas AI is an AI and robotics company. Our engineers in Dublin build the AI and software. Our team in Karnataka runs data collection, testing and installs on real processing lines.",
      "We come from an arecanut-growing family, so we build for the people who work these lines every day.",
    ],
    teamImageAlt: "Fresh arecanut being sorted by hand after dehusking in Karnataka",

    ctaTitle: "Run a processing line? Let's talk.",
    ctaBody: "Join the waitlist for the Areca Sorter, or tell us about your line and what you sort by hand today.",
    ctaWaitlist: "Join the waitlist",
    ctaContact: "Contact us",
  },
  kn: {
    heroEyebrow: "ಫಿಸಿಕಲ್ AI · ಆಹಾರ ಸಂಸ್ಕರಣೆ",
    heroTitle: "ಆಹಾರ ಸಂಸ್ಕರಣೆಗೆ ಫಿಸಿಕಲ್ AI",
    heroBody:
      "ಸಂಸ್ಕರಣಾ ಲೈನ್‌ನಲ್ಲಿ ಸಾಗುವ ಪ್ರತಿಯೊಂದನ್ನೂ ಪರಿಶೀಲಿಸಿ ವಿಂಗಡಿಸುವ ಯಂತ್ರಗಳನ್ನು ನಾವು ತಯಾರಿಸುತ್ತೇವೆ. ನಮ್ಮ ಮೊದಲ ಯಂತ್ರ ಸುಲಿದ ತಕ್ಷಣ ಹಸಿ ಅಡಿಕೆಯನ್ನು ವಿಂಗಡಿಸುತ್ತದೆ.",
    heroWaitlist: "ವಿಂಗಡಣೆ ಯಂತ್ರದ ಕಾಯುವ ಪಟ್ಟಿಗೆ ಸೇರಿ",
    heroSorter: "Areca Sorter ನೋಡಿ (English)",
    heroNote: "NVIDIA Inception ಸದಸ್ಯ",
    heroImageAlt: "ನಾರು ಉಳಿದ ಹಸಿ ಅಡಿಕೆ ಮತ್ತು ಸ್ವಚ್ಛ ಅಡಿಕೆ",

    problemEyebrow: "ಸಮಸ್ಯೆ",
    problemTitle: "ಆಹಾರ ಲೈನ್‌ಗಳು ಇನ್ನೂ ಮನುಷ್ಯರ ಕಣ್ಣಿನ ಮೇಲೆ ನಡೆಯುತ್ತಿವೆ",
    problemBody:
      "ಸುಲಿದ ನಂತರ ಕೆಲಸಗಾರರು ಇಡೀ ಪಾಳಿಯಲ್ಲಿ ಒಂದೊಂದೇ ಹಸಿ ಅಡಿಕೆಯನ್ನು ಕೈಯಿಂದ ಪರಿಶೀಲಿಸುತ್ತಾರೆ. ಇದು ನಿಧಾನ ಮತ್ತು ಆಯಾಸದ ಕೆಲಸ, ತಪ್ಪುಗಳು ಖರೀದಿದಾರರನ್ನು ತಲುಪುತ್ತವೆ.",
    problemPoints: [
      { title: "ಕೈಯಿಂದ ಪರಿಶೀಲನೆ", body: "ಪ್ರತಿಯೊಂದು ಅಡಿಕೆಯೂ ಕೆಲಸಗಾರರ ಕಣ್ಣು ಮತ್ತು ಕೈಗಳ ಮೂಲಕ ಹಾದುಹೋಗುತ್ತದೆ." },
      { title: "ಪಾಳಿಯಿಂದ ಪಾಳಿಗೆ ಬದಲು", body: "ಗುಣಮಟ್ಟ ಯಾರು ಪರಿಶೀಲಿಸುತ್ತಾರೆ, ಎಷ್ಟು ಹೊತ್ತು ಕೆಲಸ ಮಾಡಿದ್ದಾರೆ ಎಂಬುದರ ಮೇಲೆ ಅವಲಂಬಿತ." },
      { title: "ದಾಖಲೆ ಇಲ್ಲ", body: "ಎಷ್ಟು ಒಳ್ಳೆಯ ಅಡಿಕೆ ನಷ್ಟವಾಯಿತು, ಖರೀದಿದಾರರಿಗೆ ಏನು ಹೋಯಿತು ಎಂಬುದು ಯಾರಿಗೂ ಗೊತ್ತಿಲ್ಲ." },
    ],

    productEyebrow: "ಮುಖ್ಯ ಉತ್ಪನ್ನ",
    productTitle: "Banas Areca Sorter",
    productBody:
      "ಸುಲಿದ ತಕ್ಷಣ ಹಸಿ ಅಡಿಕೆಗೆ AI ವಿಂಗಡಣೆ ಯಂತ್ರ. ಸ್ವಚ್ಛ ಅಡಿಕೆ ನೇರವಾಗಿ ಬೇಯಿಸಲು ಹೋಗುತ್ತದೆ. ನಾರು ಉಳಿದ ಅಡಿಕೆ ಸುಲಿಯಲು ಹೋಗುತ್ತದೆ, ಒಡೆದ ಅಥವಾ ಕೊಳೆತ ಅಡಿಕೆ ಬೇರೆಯಾಗುತ್ತದೆ.",
    productPoints: [
      "ಕೆಲವು ಮಾದರಿಗಳನ್ನಲ್ಲ, ಪ್ರತಿಯೊಂದು ಅಡಿಕೆಯನ್ನೂ ಪರಿಶೀಲಿಸುತ್ತದೆ",
      "ಸುಲಿದ ನಂತರ ಕೈಯಿಂದ ಪರಿಶೀಲಿಸುವ ಕೆಲಸ ಕಡಿಮೆ",
      "ಮೂರು ಸ್ಪಷ್ಟ ವಿಭಾಗಗಳು: ಸ್ವಚ್ಛ, ಸುಲಿಯಲು, ತಿರಸ್ಕೃತ",
    ],
    productStatus: "ತಯಾರಿಯಲ್ಲಿದೆ · ಕಾಯುವ ಪಟ್ಟಿ ತೆರೆದಿದೆ",
    productCta: "ವಿಂಗಡಣೆ ಯಂತ್ರ ನೋಡಿ (English)",
    productImageAlt: "ಸುಲಿಯುವ ಯಂತ್ರದಿಂದ ಹೊರಬರುತ್ತಿರುವ ಹಸಿ ಅಡಿಕೆ ಮತ್ತು ಸಿಪ್ಪೆ",

    approachEyebrow: "ನಾವು ಹೇಗೆ ತಯಾರಿಸುತ್ತೇವೆ",
    approachTitle: "ನಿಜವಾದ ಲೈನ್‌ಗಳಲ್ಲಿ, ಅವುಗಳನ್ನು ನಡೆಸುವವರೊಂದಿಗೆ",
    approach: [
      { title: "ನಿಜವಾದ ಲೈನ್‌ನ ಮಾಹಿತಿ", body: "ನಮ್ಮ ಮಾಹಿತಿಯನ್ನು ಲ್ಯಾಬ್‌ನಲ್ಲಲ್ಲ, ಕರ್ನಾಟಕದ ಕೆಲಸ ಮಾಡುತ್ತಿರುವ ಸಂಸ್ಕರಣಾ ಲೈನ್‌ಗಳಲ್ಲಿ ಸಂಗ್ರಹಿಸುತ್ತೇವೆ." },
      { title: "ಸಂಸ್ಕರಣೆದಾರರೊಂದಿಗೆ", body: "ಪ್ರತಿ ಯಂತ್ರವನ್ನು ಅದನ್ನು ಪ್ರತಿದಿನ ನಡೆಸುವ ಸಂಸ್ಕರಣೆದಾರರೊಂದಿಗೆ ರೂಪಿಸುತ್ತೇವೆ." },
      { title: "ಘಟಕದ ನೆಲಕ್ಕಾಗಿ", body: "ಧೂಳು, ಬಿಸಿಲು, ಸಿಪ್ಪೆ ಮತ್ತು ದೀರ್ಘ ಕೊಯ್ಲಿನ ಪಾಳಿಗಳಿಗೆ ತಯಾರಿಸಲಾಗಿದೆ." },
    ],

    roadmapEyebrow: "ನಮ್ಮ ಮುಂದಿನ ಹಾದಿ",
    roadmapTitle: "ಒಂದೊಂದೇ ಲೈನ್",
    roadmap: [
      { tag: "ಈಗ", title: "Areca Sorter", body: "ಕರ್ನಾಟಕದ ಅಡಿಕೆ ಸಂಸ್ಕರಣೆದಾರರೊಂದಿಗೆ ತಯಾರಿಯಲ್ಲಿದೆ." },
      { tag: "ಮುಂದೆ", title: "ಇನ್ನಷ್ಟು ಉತ್ಪನ್ನ ಲೈನ್‌ಗಳು", body: "ಇನ್ನೂ ಕೈಯಿಂದ ವಿಂಗಡಿಸುವ ಇತರ ಬೆಳೆಗಳಿಗೂ ಇದೇ ರೀತಿ." },
      { tag: "ನಂತರ", title: "ಜಗತ್ತಿನಾದ್ಯಂತ", body: "ಭಾರತ ಮತ್ತು ವಿದೇಶಗಳ ಸಂಸ್ಕರಣೆದಾರರಿಗೆ ಯಂತ್ರಗಳು." },
    ],

    intelEyebrow: "ಸಮುದಾಯಕ್ಕೆ ಉಚಿತ",
    intelTitle: "Banas Intelligence",
    intelBody:
      "ಅಡಿಕೆ ಸಮುದಾಯಕ್ಕಾಗಿ ನಮ್ಮ ಉಚಿತ ಮಾರುಕಟ್ಟೆ ಸಾಧನ. ಹವಾಮಾನ, ಆವಕ, ಸುದ್ದಿ, ನೀತಿ ಮತ್ತು ವ್ಯಾಪಾರದ ಮಾಹಿತಿಯನ್ನು ಓದಿ ಬೆಲೆ ಯಾವ ಕಡೆಗೆ ಸಾಗುತ್ತಿದೆ ಎಂದು ತೋರಿಸುತ್ತದೆ.",
    intelCta: "Banas Intelligence ಉಚಿತವಾಗಿ ಬಳಸಿ",
    intelCommunity: "WhatsApp ಸಮುದಾಯಕ್ಕೆ ಸೇರಿ",
    intelImageAlt: "2 ವರ್ಷದ ಸಾಮಾನ್ಯ ಮಟ್ಟದೊಂದಿಗೆ ಅಡಿಕೆ ಬೆಲೆಯ Banas Intelligence ಚಾರ್ಟ್",

    teamEyebrow: "ತಂಡ",
    teamTitle: "ಡಬ್ಲಿನ್‌ನಲ್ಲಿ ಎಂಜಿನಿಯರಿಂಗ್. ಕರ್ನಾಟಕದಲ್ಲಿ ಕ್ಷೇತ್ರ ಕೆಲಸ.",
    team: [
      "Banas AI ಒಂದು AI ಮತ್ತು ರೊಬೊಟಿಕ್ಸ್ ಸಂಸ್ಥೆ. ಡಬ್ಲಿನ್‌ನ ನಮ್ಮ ಎಂಜಿನಿಯರ್‌ಗಳು AI ಮತ್ತು ಸಾಫ್ಟ್‌ವೇರ್ ತಯಾರಿಸುತ್ತಾರೆ. ಕರ್ನಾಟಕದ ನಮ್ಮ ತಂಡ ನಿಜವಾದ ಸಂಸ್ಕರಣಾ ಲೈನ್‌ಗಳಲ್ಲಿ ಮಾಹಿತಿ ಸಂಗ್ರಹ, ಪರೀಕ್ಷೆ ಮತ್ತು ಅಳವಡಿಕೆ ನಡೆಸುತ್ತದೆ.",
      "ನಾವು ಅಡಿಕೆ ಬೆಳೆಯುವ ಕುಟುಂಬದಿಂದ ಬಂದವರು, ಹಾಗಾಗಿ ಈ ಲೈನ್‌ಗಳಲ್ಲಿ ಪ್ರತಿದಿನ ದುಡಿಯುವವರಿಗಾಗಿ ತಯಾರಿಸುತ್ತೇವೆ.",
    ],
    teamImageAlt: "ಕರ್ನಾಟಕದಲ್ಲಿ ಸುಲಿದ ಹಸಿ ಅಡಿಕೆಯನ್ನು ಕೈಯಿಂದ ವಿಂಗಡಿಸುತ್ತಿರುವುದು",

    ctaTitle: "ಸಂಸ್ಕರಣಾ ಘಟಕ ನಡೆಸುತ್ತೀರಾ? ಮಾತನಾಡೋಣ.",
    ctaBody: "Areca Sorter ಕಾಯುವ ಪಟ್ಟಿಗೆ ಸೇರಿ, ಅಥವಾ ನಿಮ್ಮ ಲೈನ್ ಮತ್ತು ಇಂದು ಕೈಯಿಂದ ಏನು ವಿಂಗಡಿಸುತ್ತೀರಿ ಎಂದು ತಿಳಿಸಿ.",
    ctaWaitlist: "ಕಾಯುವ ಪಟ್ಟಿಗೆ ಸೇರಿ",
    ctaContact: "ಸಂಪರ್ಕಿಸಿ",
  },
};

const Eyebrow = ({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) => (
  <p className={`font-dm-mono text-xs uppercase tracking-[0.2em] ${dark ? "text-green-accent" : "text-green-secondary"}`}>
    {children}
  </p>
);

export function HomeHero({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  return (
    <section className="bg-[#0B1330] text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[3fr_2fr]">
        <div>
          <Eyebrow dark>{t.heroEyebrow}</Eyebrow>
          <h1 className="mt-5 font-sora text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {t.heroTitle}
          </h1>
          <p className="mt-6 max-w-2xl font-inter text-lg font-light leading-relaxed text-white/75 sm:text-xl">
            {t.heroBody}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href={localPath(lang, "/contact?interest=sorter")}
              className="rounded-button bg-green-accent px-6 py-3 font-inter font-medium text-[#0B1330] transition-colors hover:bg-white"
            >
              {t.heroWaitlist}
            </Link>
            <Link
              href="/areca-sorter"
              className="inline-flex items-center gap-2 rounded-button border border-white/30 px-6 py-3 font-inter font-medium text-white transition-colors hover:border-white"
            >
              {t.heroSorter}
              <FaArrowRight size={12} />
            </Link>
          </div>
          <p className="mt-10 font-dm-mono text-xs uppercase tracking-[0.2em] text-white/50">{t.heroNote}</p>
        </div>
        <Image
          src="/images/areca-fibre-vs-clean.jpg"
          alt={t.heroImageAlt}
          width={900}
          height={1377}
          priority
          sizes="(min-width: 1024px) 35vw, 100vw"
          className="mx-auto max-h-[560px] w-auto rounded-card object-cover shadow-2xl ring-1 ring-white/10"
        />
      </div>
    </section>
  );
}

export function HomeProblem({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  return (
    <section className="section-padding bg-background">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Eyebrow>{t.problemEyebrow}</Eyebrow>
        <h2 className="mt-4 max-w-3xl font-sora text-3xl font-semibold text-body-text sm:text-4xl">{t.problemTitle}</h2>
        <p className="mt-5 max-w-3xl font-inter text-lg font-light leading-relaxed text-muted-text">{t.problemBody}</p>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.problemPoints.map(({ title, body }, i) => (
            <div key={title} className="border-t-2 border-primary pt-5">
              <p className="font-dm-mono text-sm text-muted-text">0{i + 1}</p>
              <h3 className="mt-2 font-sora text-xl font-semibold text-body-text">{title}</h3>
              <p className="mt-2 font-inter font-light leading-relaxed text-muted-text">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeProduct({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  return (
    <section id="ecosystem" className="section-padding bg-surface">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 md:grid-cols-2">
        <Image
          src="/images/areca-dehusker-output.jpg"
          alt={t.productImageAlt}
          width={1200}
          height={1200}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="h-auto max-h-[520px] w-full rounded-card object-cover"
        />
        <div>
          <Eyebrow>{t.productEyebrow}</Eyebrow>
          <h2 className="mt-4 font-sora text-3xl font-semibold text-body-text sm:text-4xl">{t.productTitle}</h2>
          <p className="mt-3 inline-block rounded-full bg-green-light px-3 py-1 font-dm-mono text-xs text-green-secondary">
            {t.productStatus}
          </p>
          <p className="mt-5 font-inter text-lg font-light leading-relaxed text-muted-text">{t.productBody}</p>
          <ul className="mt-6 space-y-3">
            {t.productPoints.map((point) => (
              <li key={point} className="flex gap-3 font-inter text-body-text">
                <span className="mt-[2px] text-green-accent">&#9679;</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/areca-sorter"
            className="mt-8 inline-flex items-center gap-2 font-inter font-medium text-primary transition-all duration-200 hover:gap-3"
          >
            {t.productCta}
            <FaArrowRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function HomeApproach({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  return (
    <section className="section-padding bg-[#0B1330] text-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Eyebrow dark>{t.approachEyebrow}</Eyebrow>
        <h2 className="mt-4 max-w-3xl font-sora text-3xl font-semibold sm:text-4xl">{t.approachTitle}</h2>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.approach.map(({ title, body }) => (
            <div key={title} className="rounded-card border border-white/10 bg-white/5 p-6">
              <h3 className="font-sora text-xl font-semibold">{title}</h3>
              <p className="mt-3 font-inter font-light leading-relaxed text-white/70">{body}</p>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <Eyebrow dark>{t.roadmapEyebrow}</Eyebrow>
          <h2 className="mt-4 font-sora text-3xl font-semibold sm:text-4xl">{t.roadmapTitle}</h2>
          <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.roadmap.map(({ tag, title, body }, i) => (
              <li key={title} className={`border-t-2 pt-5 ${i === 0 ? "border-green-accent" : "border-white/20"}`}>
                <p className={`font-dm-mono text-xs uppercase tracking-[0.2em] ${i === 0 ? "text-green-accent" : "text-white/50"}`}>
                  {tag}
                </p>
                <h3 className="mt-2 font-sora text-xl font-semibold">{title}</h3>
                <p className="mt-2 font-inter font-light leading-relaxed text-white/70">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function HomeIntel({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  return (
    <section className="section-padding bg-background">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 md:grid-cols-[2fr_3fr]">
        <div>
          <Eyebrow>{t.intelEyebrow}</Eyebrow>
          <h2 className="mt-4 font-sora text-3xl font-semibold text-body-text">{t.intelTitle}</h2>
          <p className="mt-5 font-inter text-lg font-light leading-relaxed text-muted-text">{t.intelBody}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href={INTEL_URL} target="_blank" rel="noopener noreferrer" className="btn-primary font-inter">
              {t.intelCta}
            </a>
            <a href={WHATSAPP_COMMUNITY_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary font-inter">
              {t.intelCommunity}
            </a>
          </div>
        </div>
        <a href={INTEL_URL} target="_blank" rel="noopener noreferrer" className="block">
          <Image
            src="/images/intel-price-chart.jpg"
            alt={t.intelImageAlt}
            width={1400}
            height={567}
            sizes="(min-width: 768px) 60vw, 100vw"
            className="h-auto w-full rounded-card border border-border bg-surface"
          />
        </a>
      </div>
    </section>
  );
}

export function HomeTeam({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  return (
    <section id="about" className="section-padding bg-surface">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 md:grid-cols-2">
        <div>
          <Eyebrow>{t.teamEyebrow}</Eyebrow>
          <h2 className="mt-4 font-sora text-3xl font-semibold text-body-text sm:text-4xl">{t.teamTitle}</h2>
          <div className="mt-5 space-y-4 font-inter text-lg font-light leading-relaxed text-muted-text">
            {t.team.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <Image
          src="/images/areca-hand-sorting.jpg"
          alt={t.teamImageAlt}
          width={876}
          height={720}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="h-auto w-full rounded-card"
        />
      </div>
    </section>
  );
}

export function HomeCta({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  return (
    <section className="bg-[#0B1330] py-20 text-white">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <h2 className="font-sora text-3xl font-semibold sm:text-4xl">{t.ctaTitle}</h2>
        <p className="mt-5 font-inter text-lg font-light leading-relaxed text-white/75">{t.ctaBody}</p>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href={localPath(lang, "/contact?interest=sorter")}
            className="rounded-button bg-green-accent px-6 py-3 font-inter font-medium text-[#0B1330] transition-colors hover:bg-white"
          >
            {t.ctaWaitlist}
          </Link>
          <Link
            href={localPath(lang, "/contact")}
            className="rounded-button border border-white/30 px-6 py-3 font-inter font-medium text-white transition-colors hover:border-white"
          >
            {t.ctaContact}
          </Link>
        </div>
      </div>
    </section>
  );
}
