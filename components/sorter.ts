import type { Lang } from "./i18n";

// Copy for the Banas Areca Sorter page (/areca-sorter and /kn/areca-sorter).
// The FAQ feeds both the visible list and the FAQPage JSON-LD, so edit it here only.
// Rule: say what the sorter does for the processor, never how it works
// (no mechanisms, hardware, models, accuracy figures or prices).

export const SORTER_NAME = "Banas Areca Sorter";

type SorterCopy = {
  metaTitle: string;
  metaDescription: string;
  status: string;
  title: string;
  summary: string;
  waitlist: string;
  questions: string;
  heroImageAlt: string;
  pointsTitle: string;
  points: { title: string; body: string }[];
  fibreAlt: string;
  fibreCaption: string;
  fitsTitle: string;
  fitsBody: string;
  dehuskerAlt: string;
  dehuskerCaption: string;
  faqTitle: string;
  faq: { question: string; answer: string }[];
  closing: string;
  closingLink: string;
};

export const SORTER_COPY: Record<Lang, SorterCopy> = {
  en: {
    metaTitle: "AI sorter for fresh arecanut after dehusking",
    metaDescription:
      "The Banas Areca Sorter sorts fresh arecanut after dehusking: clean nuts on to boiling, fibre nuts to peeling, rejects out. In development, waitlist open.",
    status: "In development · Waitlist open",
    title: "AI sorter for fresh arecanut",
    summary:
      "An AI sorter for fresh arecanut, right after dehusking. Clean nuts go straight on to boiling. Nuts with fibre left on, and cracked, rotten or undehusked nuts, come off before they reach your workers or your buyers.",
    waitlist: "Join the sorter waitlist",
    questions: "Common questions",
    heroImageAlt: "Fresh arecanut with fibre left on (top) and clean nuts (bottom)",
    pointsTitle: "What it does for your line",
    points: [
      { title: "Every nut checked", body: "Each nut is looked at, not a handful from the batch." },
      { title: "Less hand inspection", body: "Workers peel the nuts that need it instead of checking every nut." },
      { title: "Three clear streams", body: "Clean nuts move on, fibre nuts go to peeling, rejects go out." },
      { title: "Built for fresh nuts", body: "Made for fresh, unboiled arecanut straight off the dehusker." },
    ],
    fibreAlt: "A fresh arecanut with fibre still on after dehusking",
    fibreCaption: "A nut with fibre left on after dehusking. Today workers find these by hand.",
    fitsTitle: "Where it fits",
    fitsBody:
      "The sorter sits right after your dehusker. Today nuts and husk come out together and workers pick through them by hand. With the sorter, clean nuts move on to boiling and only the nuts that need peeling reach your workers.",
    dehuskerAlt: "Fresh arecanut and husk coming out of a dehusker",
    dehuskerCaption: "Nuts and husk straight off a dehusker.",
    faqTitle: "Common questions",
    faq: [
      {
        question: "What does the Banas Areca Sorter do?",
        answer:
          "It sorts fresh arecanut right after dehusking into three streams: clean nuts that go on to boiling, nuts with fibre left on that go to peeling, and rejects such as cracked, rotten or undehusked nuts.",
      },
      {
        question: "Who is it for?",
        answer:
          "Arecanut processors who dehusk fresh nuts, starting in Karnataka. It sits right after the dehusker, where workers check and peel nuts by hand today.",
      },
      {
        question: "Does it sort dried arecanut (chali)?",
        answer: "No. It is built for fresh, unboiled nuts straight after dehusking.",
      },
      {
        question: "When can I get one?",
        answer:
          "The sorter is in development with processors in Karnataka. Waitlist members hear first and get first access to pilots.",
      },
      {
        question: "How much will it cost?",
        answer: "We will share pricing with waitlist members when pilots start.",
      },
    ],
    closing: "Run a processing unit and want to see it first?",
    closingLink: "Join the waitlist",
  },
  kn: {
    metaTitle: "ಸುಲಿದ ಹಸಿ ಅಡಿಕೆಗೆ AI ವಿಂಗಡಣೆ ಯಂತ್ರ",
    metaDescription:
      "Banas Areca Sorter ಸುಲಿದ ಹಸಿ ಅಡಿಕೆಯನ್ನು ವಿಂಗಡಿಸುತ್ತದೆ: ಸ್ವಚ್ಛ ಅಡಿಕೆ ಬೇಯಿಸಲು, ನಾರು ಉಳಿದ ಅಡಿಕೆ ಸುಲಿಯಲು, ತಿರಸ್ಕೃತ ಅಡಿಕೆ ಹೊರಗೆ. ತಯಾರಿಯಲ್ಲಿದೆ, ಕಾಯುವ ಪಟ್ಟಿ ತೆರೆದಿದೆ.",
    status: "ತಯಾರಿಯಲ್ಲಿದೆ · ಕಾಯುವ ಪಟ್ಟಿ ತೆರೆದಿದೆ",
    title: "ಹಸಿ ಅಡಿಕೆಗೆ AI ವಿಂಗಡಣೆ ಯಂತ್ರ",
    summary:
      "ಸುಲಿದ ತಕ್ಷಣ ಹಸಿ ಅಡಿಕೆಗೆ AI ವಿಂಗಡಣೆ ಯಂತ್ರ. ಸ್ವಚ್ಛ ಅಡಿಕೆ ನೇರವಾಗಿ ಬೇಯಿಸಲು ಹೋಗುತ್ತದೆ. ನಾರು ಉಳಿದ ಅಡಿಕೆ, ಹಾಗೂ ಒಡೆದ, ಕೊಳೆತ ಅಥವಾ ಸುಲಿಯದ ಅಡಿಕೆ ಕೆಲಸಗಾರರು ಅಥವಾ ಖರೀದಿದಾರರನ್ನು ತಲುಪುವ ಮೊದಲೇ ಬೇರೆಯಾಗುತ್ತವೆ.",
    waitlist: "ವಿಂಗಡಣೆ ಯಂತ್ರದ ಕಾಯುವ ಪಟ್ಟಿಗೆ ಸೇರಿ",
    questions: "ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು",
    heroImageAlt: "ನಾರು ಉಳಿದ ಹಸಿ ಅಡಿಕೆ (ಮೇಲೆ) ಮತ್ತು ಸ್ವಚ್ಛ ಅಡಿಕೆ (ಕೆಳಗೆ)",
    pointsTitle: "ನಿಮ್ಮ ಘಟಕಕ್ಕೆ ಇದರಿಂದ ಏನು ಲಾಭ",
    points: [
      { title: "ಪ್ರತಿಯೊಂದು ಅಡಿಕೆಯ ಪರಿಶೀಲನೆ", body: "ರಾಶಿಯಿಂದ ಕೆಲವನ್ನಲ್ಲ, ಪ್ರತಿಯೊಂದು ಅಡಿಕೆಯನ್ನೂ ನೋಡುತ್ತದೆ." },
      { title: "ಕೈ ಪರಿಶೀಲನೆ ಕಡಿಮೆ", body: "ಕೆಲಸಗಾರರು ಎಲ್ಲಾ ಅಡಿಕೆಯನ್ನು ನೋಡುವ ಬದಲು ಸುಲಿಯಬೇಕಾದದ್ದನ್ನು ಮಾತ್ರ ಸುಲಿಯುತ್ತಾರೆ." },
      { title: "ಮೂರು ಸ್ಪಷ್ಟ ವಿಭಾಗಗಳು", body: "ಸ್ವಚ್ಛ ಅಡಿಕೆ ಮುಂದೆ, ನಾರು ಉಳಿದ ಅಡಿಕೆ ಸುಲಿಯಲು, ತಿರಸ್ಕೃತ ಅಡಿಕೆ ಹೊರಗೆ." },
      { title: "ಹಸಿ ಅಡಿಕೆಗಾಗಿ", body: "ಸುಲಿಯುವ ಯಂತ್ರದಿಂದ ನೇರವಾಗಿ ಬರುವ, ಬೇಯಿಸದ ಹಸಿ ಅಡಿಕೆಗಾಗಿ ತಯಾರಿಸಲಾಗಿದೆ." },
    ],
    fibreAlt: "ಸುಲಿದ ನಂತರ ನಾರು ಉಳಿದ ಹಸಿ ಅಡಿಕೆ",
    fibreCaption: "ಸುಲಿದ ನಂತರ ನಾರು ಉಳಿದ ಅಡಿಕೆ. ಇಂದು ಕೆಲಸಗಾರರು ಇವನ್ನು ಕೈಯಿಂದ ಹುಡುಕುತ್ತಾರೆ.",
    fitsTitle: "ಘಟಕದಲ್ಲಿ ಇದರ ಸ್ಥಾನ",
    fitsBody:
      "ವಿಂಗಡಣೆ ಯಂತ್ರ ನಿಮ್ಮ ಸುಲಿಯುವ ಯಂತ್ರದ ನಂತರ ಇರುತ್ತದೆ. ಇಂದು ಅಡಿಕೆ ಮತ್ತು ಸಿಪ್ಪೆ ಒಟ್ಟಿಗೆ ಹೊರಬರುತ್ತವೆ, ಕೆಲಸಗಾರರು ಕೈಯಿಂದ ಆರಿಸುತ್ತಾರೆ. ವಿಂಗಡಣೆ ಯಂತ್ರದೊಂದಿಗೆ ಸ್ವಚ್ಛ ಅಡಿಕೆ ಬೇಯಿಸಲು ಹೋಗುತ್ತದೆ, ಸುಲಿಯಬೇಕಾದ ಅಡಿಕೆ ಮಾತ್ರ ಕೆಲಸಗಾರರನ್ನು ತಲುಪುತ್ತದೆ.",
    dehuskerAlt: "ಸುಲಿಯುವ ಯಂತ್ರದಿಂದ ಹೊರಬರುತ್ತಿರುವ ಹಸಿ ಅಡಿಕೆ ಮತ್ತು ಸಿಪ್ಪೆ",
    dehuskerCaption: "ಸುಲಿಯುವ ಯಂತ್ರದಿಂದ ನೇರವಾಗಿ ಬಂದ ಅಡಿಕೆ ಮತ್ತು ಸಿಪ್ಪೆ.",
    faqTitle: "ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು",
    faq: [
      {
        question: "Banas Areca Sorter ಏನು ಮಾಡುತ್ತದೆ?",
        answer:
          "ಸುಲಿದ ತಕ್ಷಣ ಹಸಿ ಅಡಿಕೆಯನ್ನು ಮೂರು ವಿಭಾಗಗಳಾಗಿ ವಿಂಗಡಿಸುತ್ತದೆ: ಬೇಯಿಸಲು ಹೋಗುವ ಸ್ವಚ್ಛ ಅಡಿಕೆ, ಸುಲಿಯಲು ಹೋಗುವ ನಾರು ಉಳಿದ ಅಡಿಕೆ, ಮತ್ತು ಒಡೆದ, ಕೊಳೆತ ಅಥವಾ ಸುಲಿಯದ ತಿರಸ್ಕೃತ ಅಡಿಕೆ.",
      },
      {
        question: "ಇದು ಯಾರಿಗಾಗಿ?",
        answer:
          "ಹಸಿ ಅಡಿಕೆ ಸುಲಿಯುವ ಸಂಸ್ಕರಣೆದಾರರಿಗಾಗಿ, ಮೊದಲು ಕರ್ನಾಟಕದಲ್ಲಿ. ಇಂದು ಕೆಲಸಗಾರರು ಕೈಯಿಂದ ಪರಿಶೀಲಿಸಿ ಸುಲಿಯುವ ಜಾಗದಲ್ಲಿ, ಸುಲಿಯುವ ಯಂತ್ರದ ನಂತರ ಇದು ಇರುತ್ತದೆ.",
      },
      {
        question: "ಒಣ ಅಡಿಕೆ (ಚಾಲಿ) ವಿಂಗಡಿಸುತ್ತದೆಯೇ?",
        answer: "ಇಲ್ಲ. ಸುಲಿದ ತಕ್ಷಣದ ಬೇಯಿಸದ ಹಸಿ ಅಡಿಕೆಗಾಗಿ ತಯಾರಿಸಲಾಗಿದೆ.",
      },
      {
        question: "ಇದು ಯಾವಾಗ ಸಿಗುತ್ತದೆ?",
        answer:
          "ಕರ್ನಾಟಕದ ಸಂಸ್ಕರಣೆದಾರರೊಂದಿಗೆ ತಯಾರಿಯಲ್ಲಿದೆ. ಕಾಯುವ ಪಟ್ಟಿಯ ಸದಸ್ಯರಿಗೆ ಸುದ್ದಿ ಮೊದಲು ತಿಳಿಯುತ್ತದೆ ಮತ್ತು ಪೈಲಟ್‌ಗಳಲ್ಲಿ ಮೊದಲ ಅವಕಾಶ ಸಿಗುತ್ತದೆ.",
      },
      {
        question: "ಇದರ ಬೆಲೆ ಎಷ್ಟು?",
        answer: "ಪೈಲಟ್‌ಗಳು ಆರಂಭವಾದಾಗ ಕಾಯುವ ಪಟ್ಟಿಯ ಸದಸ್ಯರಿಗೆ ಬೆಲೆ ತಿಳಿಸುತ್ತೇವೆ.",
      },
    ],
    closing: "ಸಂಸ್ಕರಣಾ ಘಟಕ ನಡೆಸುತ್ತೀರಾ, ಮೊದಲು ನೋಡಬೇಕೇ?",
    closingLink: "ಕಾಯುವ ಪಟ್ಟಿಗೆ ಸೇರಿ",
  },
};
