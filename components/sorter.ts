// Copy for the Banas Areca Sorter page. The FAQ feeds both the visible list and
// the FAQPage JSON-LD on /areca-sorter, so edit it here only.
// Rule: say what the sorter does for the processor, never how it works
// (no mechanisms, hardware, models, accuracy figures or prices).

export const SORTER_NAME = "Banas Areca Sorter";

export const SORTER_SUMMARY =
  "An AI sorter for fresh arecanut, right after dehusking. Clean nuts go straight on to boiling. Nuts with fibre left on, and cracked, rotten or undehusked nuts, come off before they reach your workers or your buyers.";

export const sorterPoints = [
  { title: "Every nut checked", body: "Each nut is looked at, not a handful from the batch." },
  { title: "Less hand inspection", body: "Workers peel the nuts that need it instead of checking every nut." },
  { title: "Three clear streams", body: "Clean nuts move on, fibre nuts go to peeling, rejects go out." },
  { title: "Built for fresh nuts", body: "Made for fresh, unboiled arecanut straight off the dehusker." },
];

export const sorterFaq: { question: string; answer: string }[] = [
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
    answer:
      "No. It is built for fresh, unboiled nuts straight after dehusking.",
  },
  {
    question: "When can I get one?",
    answer:
      "The sorter is in development with processors in Karnataka. Waitlist members hear first and get first access to pilots.",
  },
  {
    question: "How much will it cost?",
    answer:
      "We will share pricing with waitlist members when pilots start.",
  },
];
