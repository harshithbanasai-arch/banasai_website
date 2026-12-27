// Guides at /guides/[slug] (English) and /kn/guides/[slug] (Kannada).
// Every guide ships in BOTH languages with the same slug (owner rule, Dec 2026).
// Kannada copy needs a native speaker check before merge.
// Each guide answers one question that areca farmers and processors search for,
// and links to the sorter page. The FAQ feeds both the visible list and the
// FAQPage JSON-LD, so edit it here only.
// Rules: plain words, no em dashes, every number has a source, and never
// describe how a Banas machine works (no mechanisms, hardware, models,
// accuracy figures or prices).

import type { Lang } from "./i18n";

export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][]; caption?: string };

export type Guide = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  published: string; // YYYY-MM-DD
  updated: string; // YYYY-MM-DD
  shortAnswer: string;
  sections: { heading: string; blocks: GuideBlock[] }[];
  faq: { question: string; answer: string }[];
  sources: { label: string; url: string }[];
};

const GUIDES_EN: Guide[] = [
  {
    slug: "arecanut-grades-explained",
    title: "Arecanut grades explained: Rashi, Bette, Hasa, Gorabalu, Chali and more",
    metaTitle: "Arecanut grades explained: Rashi, Bette, Hasa, Chali",
    description:
      "What the main arecanut grades mean, red vs chali, what decides the grade, and why the price gap between grades is worth more than the cost of sorting.",
    published: "2026-12-27",
    updated: "2026-12-27",
    shortAnswer:
      "Arecanut is sold in two families: red (boiled) nuts from unripe fruit, mostly in the Malnad hills, and white chali from ripe fruit dried in the sun, mostly on the coast. Each family has local grades such as Hasa, Rashi, Bette and Gorabalu for red, and Bilegotu or Koka for chali. Grades can differ by Rs 50 to Rs 300 a kg, so a few nuts in the wrong grade cost more than sorting them.",
    sections: [
      {
        heading: "Red and chali: the two families",
        blocks: [
          {
            type: "p",
            text: "Every grade starts with one choice: when the fruit is picked and how it is processed.",
          },
          {
            type: "table",
            head: ["", "Red (boiled)", "White (chali)"],
            rows: [
              ["Fruit", "Unripe, green", "Ripe"],
              ["Processing", "Dehusked fresh, boiled, then dried", "Dried whole in the sun, then dehusked"],
              ["Main region", "Malnad (Shivamogga, Chikkamagaluru, Uttara Kannada hills)", "Coastal Karnataka and Kerala"],
              ["Example grades", "Hasa, Rashi, Bette, Gorabalu, Api", "Bilegotu, Chalikempu, Koka, Vadaku"],
            ],
          },
          {
            type: "p",
            text: "Farmers sell in these two families. After the sale, traders and co-operatives sort again into the trade grades that buyers ask for.",
          },
        ],
      },
      {
        heading: "The main grades",
        blocks: [
          {
            type: "list",
            items: [
              "Hasa and Nuli: top red grades, paid more than Rashi, Bette and Gorabalu at Shivamogga markets.",
              "Rashi (Rashi Idi): the main bulk grade of boiled red areca in Malnad. Most red areca trades here.",
              "Bette: judged on maturity, colour, look, moisture, firmness and weight. Common around Sirsi, Siddapur and Yellapur.",
              "Api or Chikani: picked slightly early. Colour, size and shape decide the price. Yellapur is best known for it.",
              "Gorabalu: a lower-priced red grade.",
              "Chali sub-grades: Bilegotu is judged on strength, weight, size, colour and skin. Chalikempu and Koka on thickness, colour and smell. Vadaku on colour, broken pieces and moisture inside.",
            ],
          },
          {
            type: "p",
            text: "Names change from market to market, so always check which grade names your buyer uses.",
          },
        ],
      },
      {
        heading: "How big is the price gap?",
        blocks: [
          {
            type: "table",
            head: ["Grade", "Average rate (Rs per kg)"],
            rows: [
              ["Hasa", "590 to 780"],
              ["Bette", "500 to 550"],
              ["Rashi Idi", "440 to 480"],
              ["Gorabalu", "350 to 410"],
              ["Chali", "350 to 390"],
              ["Sippe Gotu", "about 170"],
            ],
            caption: "MAMCOS average rates, 13 to 19 October 2026. Prices move every week.",
          },
          {
            type: "p",
            text: "Next-door grades are often Rs 50 to Rs 300 a kg apart. Hand cleaning costs about Rs 3 a kg in our area. So when nuts slip into a lower grade, the loss is many times what it costs to sort them well.",
          },
          {
            type: "p",
            text: "A simple example: in a 100 kg lot, 5 kg that drop one grade at a Rs 100 gap lose Rs 500. Cleaning the whole lot by hand costs about Rs 300.",
          },
        ],
      },
      {
        heading: "What decides the grade",
        blocks: [
          {
            type: "list",
            items: [
              "Maturity when picked. This is the biggest factor, and it is set in the garden.",
              "Boiling and drying. Even colour and the right moisture keep the nut in a good grade.",
              "Colour and gloss. Boiled nuts should be bright dark brown outside and creamy white when broken.",
              "Size, shape and weight. Firm, heavy, even nuts get better grades.",
              "Defects. Fibre left on, cracks, rot and broken pieces pull a lot down.",
            ],
          },
          {
            type: "p",
            text: "Many defects can be removed before boiling. A nut with fibre still on, or a cracked or rotten nut, is easiest to take out right after dehusking, while the nuts are fresh. Once boiled and mixed, it drags the whole lot down.",
          },
        ],
      },
      {
        heading: "Simple steps to get a better grade",
        blocks: [
          {
            type: "list",
            items: [
              "Pick at the right maturity for the grade you sell.",
              "Take out fibre nuts, cracked and rotten nuts right after dehusking, before boiling.",
              "Keep grades in separate bags. One mixed bag can be priced at the lower grade.",
              "Dry evenly and store dry, so nuts do not grow mould or lose colour.",
              "Check prices for each grade before you sell. Banas Intelligence shows arecanut prices and trends for free.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        question: "What is the difference between red arecanut and chali?",
        answer:
          "Red arecanut is made from unripe nuts that are dehusked, boiled and dried, mostly in the Malnad hills. Chali (white) is made from ripe nuts dried whole in the sun and then dehusked, mostly on the coast.",
      },
      {
        question: "Which arecanut grade gets the highest price?",
        answer:
          "Among red grades, Hasa and Nuli usually get more than Rashi, Bette and Gorabalu. In October 2026 MAMCOS average rates for Hasa were Rs 590 to 780 a kg, against Rs 440 to 480 for Rashi Idi.",
      },
      {
        question: "What is Rashi arecanut?",
        answer:
          "Rashi (Rashi Idi) is the main bulk grade of boiled red arecanut in the Malnad region. Most red areca is traded as Rashi.",
      },
      {
        question: "Why does sorting arecanut matter so much?",
        answer:
          "Next-door grades are often Rs 50 to Rs 300 a kg apart, while hand cleaning costs about Rs 3 a kg. A few nuts in the wrong grade lose more money than good sorting costs.",
      },
    ],
    sources: [
      { label: "ICAR-CCARI extension folder on arecanut (red and white types)", url: "https://ccari.icar.gov.in/Extension%20Folder%20No.%20107.pdf" },
      { label: "TSS Sirsi: arecanut quality factors", url: "https://tssindia.in/others/about-arecanut/quality-factors" },
      { label: "MAMCOS arecanut market rates", url: "https://mamcos.info/areca-market-rates/" },
    ],
  },
  {
    slug: "fresh-arecanut-fibre-after-dehusking",
    title: "Fibre left on fresh arecanut after dehusking: why it happens and how to sort it",
    metaTitle: "Fibre on fresh arecanut after dehusking: causes and sorting",
    description:
      "Why some fresh arecanut keeps fibre after the dehusker, how many nuts it affects, and how processors sort clean, fibre and reject nuts before boiling.",
    published: "2026-12-27",
    updated: "2026-12-27",
    shortAnswer:
      "No dehusker gets every fresh nut clean. In an ICAR test of fresh areca dehuskers, about 82% of nuts came out whole and clean, about 8% were partly husked, about 8% were not husked and 1 to 2% broke. Those nuts must be picked out and peeled or re-fed before boiling, or they pull down the grade of the whole lot.",
    sections: [
      {
        heading: "How many nuts keep fibre?",
        blocks: [
          {
            type: "table",
            head: ["Result after one pass", "Share of nuts"],
            rows: [
              ["Whole, clean nuts", "about 82%"],
              ["Partly husked (fibre left on)", "8.3% to 8.9%"],
              ["Not husked", "7.6% to 7.8%"],
              ["Broken", "1% to 2%"],
            ],
            caption: "ICAR test of three high-capacity green arecanut dehuskers (Journal of Plantation Crops, 2020).",
          },
          {
            type: "p",
            text: "So in every 100 kg, around 15 to 18 kg still needs work. The share changes with the machine, its settings and the nuts you feed it.",
          },
        ],
      },
      {
        heading: "Why fibre stays on",
        blocks: [
          {
            type: "list",
            items: [
              "Nut size. Very small or very big nuts do not fit the machine's gap well, so the husk is not gripped evenly.",
              "Maturity. Husk on some nuts holds tighter than on others, even in the same bunch.",
              "Machine settings and wear. Speed, gap and worn parts change how much husk comes off.",
              "Feeding too fast. An overloaded machine leaves more nuts partly husked.",
            ],
          },
        ],
      },
      {
        heading: "How processors sort today",
        blocks: [
          {
            type: "p",
            text: "Nuts and husk come out of the dehusker together. Workers pick through them by hand and make three piles:",
          },
          {
            type: "table",
            head: ["Pile", "What goes in", "Next step"],
            rows: [
              ["Clean", "Nuts with no fibre", "On to boiling"],
              ["Fibre", "Nuts with some husk left", "Peel by hand or knife, or feed through the dehusker once more"],
              ["Reject", "Cracked, rotten or badly damaged nuts", "Out of the lot"],
            ],
          },
          {
            type: "p",
            text: "Most nuts are already clean, so most of the worker's time goes into looking, not peeling. Workers in our area are paid about Rs 3 a kg for this work.",
          },
        ],
      },
      {
        heading: "Tips for less fibre and a better lot",
        blocks: [
          {
            type: "list",
            items: [
              "Check a sample after every change of nuts or settings. Count clean, fibre and reject in 100 nuts.",
              "Split nuts by size before the dehusker if your machine allows it.",
              "Feed at a steady rate, not in big loads.",
              "Keep fibre nuts and rejects out of the boiling batch. One fibre nut costs more after boiling than before.",
              "Note down settings next to your counts, so you learn which setting works for which nuts.",
            ],
          },
          {
            type: "p",
            text: "Fresh nuts are graded on colour, size and defects once they are boiled and dried. See our guide to arecanut grades for how much each grade is worth.",
          },
        ],
      },
      {
        heading: "Sorting with AI",
        blocks: [
          {
            type: "p",
            text: "Banas AI is building the Banas Areca Sorter for this exact step. It sits right after the dehusker and sends clean nuts on to boiling, fibre nuts to peeling and rejects out, so workers spend their time peeling instead of checking every nut. It is in development with processors in Karnataka, and the waitlist is open.",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Why is there fibre on arecanut after dehusking?",
        answer:
          "Dehuskers do not grip every nut the same way. Nut size, maturity, machine settings and feed rate all change how much husk comes off. In an ICAR test, about 8% of fresh nuts came out partly husked and about 8% not husked.",
      },
      {
        question: "What do processors do with fibre nuts?",
        answer:
          "Workers pick them out by hand after the dehusker. Fibre nuts are peeled by hand or with a knife, or fed through the dehusker again, and cracked or rotten nuts are thrown out.",
      },
      {
        question: "Should fibre nuts be boiled with clean nuts?",
        answer:
          "No. Fibre and damaged nuts lower the grade of the whole boiled lot. Take them out while the nuts are fresh.",
      },
      {
        question: "Is there a machine that sorts fresh arecanut after dehusking?",
        answer:
          "Banas AI is building the Banas Areca Sorter for fresh arecanut right after dehusking. It is in development with processors in Karnataka, and you can join the waitlist.",
      },
    ],
    sources: [
      {
        label: "Naik et al., Performance evaluation of high capacity dehusking equipment for green arecanut, Journal of Plantation Crops 48(2), 2020",
        url: "https://updatepublishing.com/journal/index.php/JPC/article/view/6371",
      },
      { label: "ICAR-CCARI extension folder on arecanut", url: "https://ccari.icar.gov.in/Extension%20Folder%20No.%20107.pdf" },
    ],
  },
];

const GUIDES_KN: Guide[] = [
  {
    slug: "arecanut-grades-explained",
    title: "ಅಡಿಕೆ ದರ್ಜೆಗಳ ವಿವರ: ರಾಶಿ, ಬೆಟ್ಟೆ, ಹಸ, ಗೊರಬಲು, ಚಾಲಿ ಮತ್ತು ಇತರೆ",
    metaTitle: "ಅಡಿಕೆ ದರ್ಜೆಗಳ ವಿವರ: ರಾಶಿ, ಬೆಟ್ಟೆ, ಹಸ, ಚಾಲಿ",
    description:
      "ಮುಖ್ಯ ಅಡಿಕೆ ದರ್ಜೆಗಳ ಅರ್ಥ, ಕೆಂಪಡಿಕೆ ಮತ್ತು ಚಾಲಿ ವ್ಯತ್ಯಾಸ, ದರ್ಜೆ ಯಾವುದರಿಂದ ನಿರ್ಧಾರವಾಗುತ್ತದೆ, ಮತ್ತು ದರ್ಜೆಗಳ ನಡುವಿನ ಬೆಲೆ ಅಂತರ ಏಕೆ ಮುಖ್ಯ.",
    published: "2026-12-27",
    updated: "2026-12-27",
    shortAnswer:
      "ಅಡಿಕೆ ಎರಡು ಬಗೆಯಲ್ಲಿ ಮಾರಾಟವಾಗುತ್ತದೆ: ಎಳೆ ಕಾಯಿಯಿಂದ ಮಾಡುವ ಕೆಂಪಡಿಕೆ (ಬೇಯಿಸಿದ), ಹೆಚ್ಚಾಗಿ ಮಲೆನಾಡಿನಲ್ಲಿ; ಮತ್ತು ಹಣ್ಣಾದ ಅಡಿಕೆಯನ್ನು ಬಿಸಿಲಿನಲ್ಲಿ ಒಣಗಿಸಿ ಮಾಡುವ ಚಾಲಿ, ಹೆಚ್ಚಾಗಿ ಕರಾವಳಿಯಲ್ಲಿ. ಕೆಂಪಡಿಕೆಯಲ್ಲಿ ಹಸ, ರಾಶಿ, ಬೆಟ್ಟೆ, ಗೊರಬಲು ಮುಂತಾದ ದರ್ಜೆಗಳಿವೆ; ಚಾಲಿಯಲ್ಲಿ ಬಿಳಿಗೋಟು, ಕೋಕ ಮುಂತಾದವು. ದರ್ಜೆಗಳ ನಡುವೆ ಕೆಜಿಗೆ ರೂ 50 ರಿಂದ 300 ವ್ಯತ್ಯಾಸ ಇರಬಹುದು. ಆದ್ದರಿಂದ ಕೆಲವು ಅಡಿಕೆ ತಪ್ಪು ದರ್ಜೆಗೆ ಸೇರಿದರೆ ಆಗುವ ನಷ್ಟ, ವಿಂಗಡಣೆಯ ಖರ್ಚಿಗಿಂತ ಹೆಚ್ಚು.",
    sections: [
      {
        heading: "ಕೆಂಪಡಿಕೆ ಮತ್ತು ಚಾಲಿ: ಎರಡು ಬಗೆ",
        blocks: [
          { type: "p", text: "ಪ್ರತಿ ದರ್ಜೆಯೂ ಒಂದು ಆಯ್ಕೆಯಿಂದ ಶುರುವಾಗುತ್ತದೆ: ಕಾಯಿ ಯಾವಾಗ ಕೊಯ್ಯುತ್ತೀರಿ ಮತ್ತು ಹೇಗೆ ಸಂಸ್ಕರಿಸುತ್ತೀರಿ." },
          {
            type: "table",
            head: ["", "ಕೆಂಪಡಿಕೆ (ಬೇಯಿಸಿದ)", "ಚಾಲಿ (ಬಿಳಿ)"],
            rows: [
              ["ಕಾಯಿ", "ಎಳೆ, ಹಸಿರು", "ಹಣ್ಣಾದ"],
              ["ಸಂಸ್ಕರಣೆ", "ಹಸಿಯಾಗಿ ಸುಲಿದು, ಬೇಯಿಸಿ, ಒಣಗಿಸುವುದು", "ಸಿಪ್ಪೆ ಸಹಿತ ಬಿಸಿಲಿನಲ್ಲಿ ಒಣಗಿಸಿ, ನಂತರ ಸುಲಿಯುವುದು"],
              ["ಮುಖ್ಯ ಪ್ರದೇಶ", "ಮಲೆನಾಡು (ಶಿವಮೊಗ್ಗ, ಚಿಕ್ಕಮಗಳೂರು, ಉತ್ತರ ಕನ್ನಡದ ಘಟ್ಟ ಪ್ರದೇಶ)", "ಕರಾವಳಿ ಕರ್ನಾಟಕ ಮತ್ತು ಕೇರಳ"],
              ["ಉದಾಹರಣೆ ದರ್ಜೆಗಳು", "ಹಸ, ರಾಶಿ, ಬೆಟ್ಟೆ, ಗೊರಬಲು, ಆಪಿ", "ಬಿಳಿಗೋಟು, ಚಾಲಿಕೆಂಪು, ಕೋಕ, ವಡಕು"],
            ],
          },
          { type: "p", text: "ರೈತರು ಈ ಎರಡು ಬಗೆಯಲ್ಲಿ ಮಾರುತ್ತಾರೆ. ಮಾರಾಟದ ನಂತರ ವ್ಯಾಪಾರಿಗಳು ಮತ್ತು ಸಹಕಾರ ಸಂಘಗಳು ಖರೀದಿದಾರರು ಕೇಳುವ ವ್ಯಾಪಾರ ದರ್ಜೆಗಳಿಗೆ ಮತ್ತೆ ವಿಂಗಡಿಸುತ್ತಾರೆ." },
        ],
      },
      {
        heading: "ಮುಖ್ಯ ದರ್ಜೆಗಳು",
        blocks: [
          {
            type: "list",
            items: [
              "ಹಸ ಮತ್ತು ನುಲಿ: ಮೇಲಿನ ಕೆಂಪಡಿಕೆ ದರ್ಜೆಗಳು. ಶಿವಮೊಗ್ಗ ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ರಾಶಿ, ಬೆಟ್ಟೆ, ಗೊರಬಲುಗಿಂತ ಹೆಚ್ಚು ಬೆಲೆ.",
              "ರಾಶಿ (ರಾಶಿ ಇಡಿ): ಮಲೆನಾಡಿನ ಬೇಯಿಸಿದ ಕೆಂಪಡಿಕೆಯ ಮುಖ್ಯ ದರ್ಜೆ. ಹೆಚ್ಚಿನ ಕೆಂಪಡಿಕೆ ಇದರಲ್ಲೇ ವ್ಯಾಪಾರವಾಗುತ್ತದೆ.",
              "ಬೆಟ್ಟೆ: ಬಲಿತಿರುವಿಕೆ, ಬಣ್ಣ, ನೋಟ, ತೇವಾಂಶ, ಗಟ್ಟಿತನ ಮತ್ತು ತೂಕದ ಮೇಲೆ ನಿರ್ಧಾರ. ಶಿರಸಿ, ಸಿದ್ದಾಪುರ, ಯಲ್ಲಾಪುರ ಸುತ್ತ ಹೆಚ್ಚು.",
              "ಆಪಿ ಅಥವಾ ಚಿಕಣಿ: ಸ್ವಲ್ಪ ಮೊದಲೇ ಕೊಯ್ಯುವ ಅಡಿಕೆ. ಬಣ್ಣ, ಗಾತ್ರ, ಆಕಾರ ಬೆಲೆ ನಿರ್ಧರಿಸುತ್ತವೆ. ಯಲ್ಲಾಪುರ ಇದಕ್ಕೆ ಹೆಸರುವಾಸಿ.",
              "ಗೊರಬಲು: ಕಡಿಮೆ ಬೆಲೆಯ ಕೆಂಪಡಿಕೆ ದರ್ಜೆ.",
              "ಚಾಲಿ ಉಪದರ್ಜೆಗಳು: ಬಿಳಿಗೋಟು ಗಟ್ಟಿತನ, ತೂಕ, ಗಾತ್ರ, ಬಣ್ಣ ಮತ್ತು ಸಿಪ್ಪೆ ನೋಡಿ. ಚಾಲಿಕೆಂಪು ಮತ್ತು ಕೋಕ ದಪ್ಪ, ಬಣ್ಣ ಮತ್ತು ವಾಸನೆ ನೋಡಿ. ವಡಕು ಬಣ್ಣ, ಒಡೆದ ತುಂಡು ಮತ್ತು ಒಳಗಿನ ತೇವಾಂಶ ನೋಡಿ.",
            ],
          },
          { type: "p", text: "ಮಾರುಕಟ್ಟೆಯಿಂದ ಮಾರುಕಟ್ಟೆಗೆ ಹೆಸರುಗಳು ಬದಲಾಗುತ್ತವೆ. ನಿಮ್ಮ ಖರೀದಿದಾರ ಯಾವ ದರ್ಜೆ ಹೆಸರು ಬಳಸುತ್ತಾರೆ ಎಂದು ಯಾವಾಗಲೂ ಕೇಳಿ." },
        ],
      },
      {
        heading: "ಬೆಲೆ ಅಂತರ ಎಷ್ಟು?",
        blocks: [
          {
            type: "table",
            head: ["ದರ್ಜೆ", "ಸರಾಸರಿ ದರ (ಕೆಜಿಗೆ ರೂ)"],
            rows: [
              ["ಹಸ", "590 ರಿಂದ 780"],
              ["ಬೆಟ್ಟೆ", "500 ರಿಂದ 550"],
              ["ರಾಶಿ ಇಡಿ", "440 ರಿಂದ 480"],
              ["ಗೊರಬಲು", "350 ರಿಂದ 410"],
              ["ಚಾಲಿ", "350 ರಿಂದ 390"],
              ["ಸಿಪ್ಪೆಗೋಟು", "ಸುಮಾರು 170"],
            ],
            caption: "ಮಾಮ್ಕೋಸ್ ಸರಾಸರಿ ದರ, 13 ರಿಂದ 19 ಅಕ್ಟೋಬರ್ 2026. ಬೆಲೆ ಪ್ರತಿ ವಾರ ಬದಲಾಗುತ್ತದೆ.",
          },
          { type: "p", text: "ಪಕ್ಕದ ದರ್ಜೆಗಳ ನಡುವೆ ಹೆಚ್ಚಾಗಿ ಕೆಜಿಗೆ ರೂ 50 ರಿಂದ 300 ಅಂತರ ಇರುತ್ತದೆ. ನಮ್ಮ ಭಾಗದಲ್ಲಿ ಕೈಯಿಂದ ಸ್ವಚ್ಛಗೊಳಿಸಲು ಕೆಜಿಗೆ ಸುಮಾರು ರೂ 3 ಖರ್ಚು. ಆದ್ದರಿಂದ ಅಡಿಕೆ ಕೆಳಗಿನ ದರ್ಜೆಗೆ ಜಾರಿದರೆ ಆಗುವ ನಷ್ಟ, ಸರಿಯಾಗಿ ವಿಂಗಡಿಸುವ ಖರ್ಚಿನ ಹಲವು ಪಟ್ಟು." },
          { type: "p", text: "ಸರಳ ಉದಾಹರಣೆ: 100 ಕೆಜಿ ಅಡಿಕೆಯಲ್ಲಿ 5 ಕೆಜಿ ರೂ 100 ಅಂತರದ ಒಂದು ದರ್ಜೆ ಕೆಳಗೆ ಹೋದರೆ ರೂ 500 ನಷ್ಟ. ಇಡೀ 100 ಕೆಜಿಯನ್ನು ಕೈಯಿಂದ ಸ್ವಚ್ಛಗೊಳಿಸಲು ಸುಮಾರು ರೂ 300." },
        ],
      },
      {
        heading: "ದರ್ಜೆ ಯಾವುದರಿಂದ ನಿರ್ಧಾರ",
        blocks: [
          {
            type: "list",
            items: [
              "ಕೊಯ್ಲಿನ ಸಮಯದ ಬಲಿತಿರುವಿಕೆ. ಇದು ಅತಿ ದೊಡ್ಡ ಅಂಶ, ಮತ್ತು ತೋಟದಲ್ಲೇ ನಿರ್ಧಾರವಾಗುತ್ತದೆ.",
              "ಬೇಯಿಸುವುದು ಮತ್ತು ಒಣಗಿಸುವುದು. ಸಮ ಬಣ್ಣ ಮತ್ತು ಸರಿಯಾದ ತೇವಾಂಶ ಒಳ್ಳೆಯ ದರ್ಜೆ ಉಳಿಸುತ್ತದೆ.",
              "ಬಣ್ಣ ಮತ್ತು ಹೊಳಪು. ಬೇಯಿಸಿದ ಅಡಿಕೆ ಹೊರಗೆ ಹೊಳೆಯುವ ಕಡು ಕಂದು, ಒಡೆದಾಗ ಒಳಗೆ ಕೆನೆ ಬಿಳಿ ಇರಬೇಕು.",
              "ಗಾತ್ರ, ಆಕಾರ ಮತ್ತು ತೂಕ. ಗಟ್ಟಿ, ಭಾರ, ಸಮ ಅಡಿಕೆಗೆ ಒಳ್ಳೆಯ ದರ್ಜೆ.",
              "ದೋಷಗಳು. ಉಳಿದ ನಾರು, ಬಿರುಕು, ಕೊಳೆತ ಮತ್ತು ಒಡೆದ ತುಂಡುಗಳು ಇಡೀ ಲಾಟ್‌ನ ದರ್ಜೆ ಇಳಿಸುತ್ತವೆ.",
            ],
          },
          { type: "p", text: "ಹಲವು ದೋಷಗಳನ್ನು ಬೇಯಿಸುವ ಮೊದಲೇ ತೆಗೆಯಬಹುದು. ನಾರು ಉಳಿದ, ಬಿರುಕು ಬಿಟ್ಟ ಅಥವಾ ಕೊಳೆತ ಅಡಿಕೆಯನ್ನು ಸುಲಿದ ತಕ್ಷಣ, ಅಡಿಕೆ ಹಸಿಯಾಗಿರುವಾಗಲೇ ತೆಗೆಯುವುದು ಸುಲಭ. ಬೇಯಿಸಿ ಬೆರೆತ ಮೇಲೆ ಅದು ಇಡೀ ಲಾಟ್‌ನ ಬೆಲೆ ಇಳಿಸುತ್ತದೆ." },
        ],
      },
      {
        heading: "ಒಳ್ಳೆಯ ದರ್ಜೆಗೆ ಸರಳ ಹೆಜ್ಜೆಗಳು",
        blocks: [
          {
            type: "list",
            items: [
              "ನೀವು ಮಾರುವ ದರ್ಜೆಗೆ ತಕ್ಕ ಬಲಿತಿರುವಿಕೆಯಲ್ಲಿ ಕೊಯ್ಯಿರಿ.",
              "ನಾರು ಉಳಿದ, ಬಿರುಕು ಮತ್ತು ಕೊಳೆತ ಅಡಿಕೆಯನ್ನು ಸುಲಿದ ತಕ್ಷಣ, ಬೇಯಿಸುವ ಮೊದಲು ತೆಗೆಯಿರಿ.",
              "ದರ್ಜೆಗಳನ್ನು ಬೇರೆ ಬೇರೆ ಚೀಲಗಳಲ್ಲಿ ಇಡಿ. ಒಂದು ಬೆರೆತ ಚೀಲಕ್ಕೆ ಕೆಳಗಿನ ದರ್ಜೆಯ ಬೆಲೆ ಸಿಗಬಹುದು.",
              "ಸಮವಾಗಿ ಒಣಗಿಸಿ, ಒಣಗಿದ ಜಾಗದಲ್ಲಿ ಇಡಿ. ಆಗ ಬೂಷ್ಟು ಬರುವುದಿಲ್ಲ, ಬಣ್ಣ ಕೆಡುವುದಿಲ್ಲ.",
              "ಮಾರುವ ಮೊದಲು ಪ್ರತಿ ದರ್ಜೆಯ ಬೆಲೆ ನೋಡಿ. Banas Intelligence ಅಡಿಕೆ ಬೆಲೆ ಮತ್ತು ಏರಿಳಿತವನ್ನು ಉಚಿತವಾಗಿ ತೋರಿಸುತ್ತದೆ.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        question: "ಕೆಂಪಡಿಕೆ ಮತ್ತು ಚಾಲಿಗೆ ಏನು ವ್ಯತ್ಯಾಸ?",
        answer: "ಕೆಂಪಡಿಕೆಯನ್ನು ಎಳೆ ಅಡಿಕೆಯನ್ನು ಸುಲಿದು, ಬೇಯಿಸಿ, ಒಣಗಿಸಿ ಮಾಡುತ್ತಾರೆ, ಹೆಚ್ಚಾಗಿ ಮಲೆನಾಡಿನಲ್ಲಿ. ಚಾಲಿಯನ್ನು ಹಣ್ಣಾದ ಅಡಿಕೆಯನ್ನು ಸಿಪ್ಪೆ ಸಹಿತ ಬಿಸಿಲಿನಲ್ಲಿ ಒಣಗಿಸಿ ನಂತರ ಸುಲಿದು ಮಾಡುತ್ತಾರೆ, ಹೆಚ್ಚಾಗಿ ಕರಾವಳಿಯಲ್ಲಿ.",
      },
      {
        question: "ಯಾವ ಅಡಿಕೆ ದರ್ಜೆಗೆ ಹೆಚ್ಚು ಬೆಲೆ?",
        answer: "ಕೆಂಪಡಿಕೆಯಲ್ಲಿ ಹಸ ಮತ್ತು ನುಲಿಗೆ ಸಾಮಾನ್ಯವಾಗಿ ರಾಶಿ, ಬೆಟ್ಟೆ, ಗೊರಬಲುಗಿಂತ ಹೆಚ್ಚು ಬೆಲೆ. ಅಕ್ಟೋಬರ್ 2026ರಲ್ಲಿ ಮಾಮ್ಕೋಸ್ ಸರಾಸರಿ ದರ ಹಸಕ್ಕೆ ಕೆಜಿಗೆ ರೂ 590 ರಿಂದ 780, ರಾಶಿ ಇಡಿಗೆ ರೂ 440 ರಿಂದ 480.",
      },
      {
        question: "ರಾಶಿ ಅಡಿಕೆ ಎಂದರೇನು?",
        answer: "ರಾಶಿ (ರಾಶಿ ಇಡಿ) ಮಲೆನಾಡಿನ ಬೇಯಿಸಿದ ಕೆಂಪಡಿಕೆಯ ಮುಖ್ಯ ದರ್ಜೆ. ಹೆಚ್ಚಿನ ಕೆಂಪಡಿಕೆ ರಾಶಿಯಾಗಿ ವ್ಯಾಪಾರವಾಗುತ್ತದೆ.",
      },
      {
        question: "ಅಡಿಕೆ ವಿಂಗಡಣೆ ಏಕೆ ಇಷ್ಟು ಮುಖ್ಯ?",
        answer: "ಪಕ್ಕದ ದರ್ಜೆಗಳ ನಡುವೆ ಹೆಚ್ಚಾಗಿ ಕೆಜಿಗೆ ರೂ 50 ರಿಂದ 300 ಅಂತರ ಇರುತ್ತದೆ, ಆದರೆ ಕೈಯಿಂದ ಸ್ವಚ್ಛಗೊಳಿಸಲು ಕೆಜಿಗೆ ಸುಮಾರು ರೂ 3. ಕೆಲವು ಅಡಿಕೆ ತಪ್ಪು ದರ್ಜೆಗೆ ಹೋದರೆ, ಒಳ್ಳೆಯ ವಿಂಗಡಣೆಯ ಖರ್ಚಿಗಿಂತ ಹೆಚ್ಚು ನಷ್ಟ.",
      },
    ],
    sources: [
      { label: "ICAR-CCARI ಅಡಿಕೆ ಮಾಹಿತಿ ಪತ್ರ (ಕೆಂಪು ಮತ್ತು ಬಿಳಿ ಬಗೆ)", url: "https://ccari.icar.gov.in/Extension%20Folder%20No.%20107.pdf" },
      { label: "ಟಿಎಸ್‌ಎಸ್ ಶಿರಸಿ: ಅಡಿಕೆ ಗುಣಮಟ್ಟದ ಅಂಶಗಳು", url: "https://tssindia.in/others/about-arecanut/quality-factors" },
      { label: "ಮಾಮ್ಕೋಸ್ ಅಡಿಕೆ ಮಾರುಕಟ್ಟೆ ದರ", url: "https://mamcos.info/areca-market-rates/" },
    ],
  },
  {
    slug: "fresh-arecanut-fibre-after-dehusking",
    title: "ಸುಲಿದ ನಂತರ ಹಸಿ ಅಡಿಕೆಯಲ್ಲಿ ಉಳಿಯುವ ನಾರು: ಏಕೆ ಉಳಿಯುತ್ತದೆ, ಹೇಗೆ ವಿಂಗಡಿಸುವುದು",
    metaTitle: "ಸುಲಿದ ಹಸಿ ಅಡಿಕೆಯಲ್ಲಿ ನಾರು: ಕಾರಣ ಮತ್ತು ವಿಂಗಡಣೆ",
    description:
      "ಸುಲಿಯುವ ಯಂತ್ರದ ನಂತರ ಕೆಲವು ಹಸಿ ಅಡಿಕೆಯಲ್ಲಿ ನಾರು ಏಕೆ ಉಳಿಯುತ್ತದೆ, ಎಷ್ಟು ಅಡಿಕೆಗೆ ಹೀಗಾಗುತ್ತದೆ, ಮತ್ತು ಸಂಸ್ಕರಣಾ ಘಟಕಗಳು ಬೇಯಿಸುವ ಮೊದಲು ಸ್ವಚ್ಛ, ನಾರು ಮತ್ತು ತಿರಸ್ಕೃತ ಅಡಿಕೆಯನ್ನು ಹೇಗೆ ವಿಂಗಡಿಸುತ್ತವೆ.",
    published: "2026-12-27",
    updated: "2026-12-27",
    shortAnswer:
      "ಯಾವ ಸುಲಿಯುವ ಯಂತ್ರವೂ ಎಲ್ಲಾ ಹಸಿ ಅಡಿಕೆಯನ್ನು ಸ್ವಚ್ಛವಾಗಿ ಸುಲಿಯುವುದಿಲ್ಲ. ಹಸಿ ಅಡಿಕೆ ಸುಲಿಯುವ ಯಂತ್ರಗಳ ICAR ಪರೀಕ್ಷೆಯಲ್ಲಿ ಸುಮಾರು 82% ಅಡಿಕೆ ಪೂರ್ತಿ ಸ್ವಚ್ಛವಾಗಿ ಬಂತು, ಸುಮಾರು 8% ಅರ್ಧ ಸುಲಿದಿತ್ತು, ಸುಮಾರು 8% ಸುಲಿದೇ ಇರಲಿಲ್ಲ, 1 ರಿಂದ 2% ಒಡೆಯಿತು. ಈ ಅಡಿಕೆಯನ್ನು ಬೇಯಿಸುವ ಮೊದಲು ಆರಿಸಿ ಸುಲಿಯಬೇಕು ಅಥವಾ ಮತ್ತೆ ಯಂತ್ರಕ್ಕೆ ಹಾಕಬೇಕು, ಇಲ್ಲದಿದ್ದರೆ ಇಡೀ ಲಾಟ್‌ನ ದರ್ಜೆ ಇಳಿಯುತ್ತದೆ.",
    sections: [
      {
        heading: "ಎಷ್ಟು ಅಡಿಕೆಯಲ್ಲಿ ನಾರು ಉಳಿಯುತ್ತದೆ?",
        blocks: [
          {
            type: "table",
            head: ["ಒಂದು ಸುತ್ತಿನ ನಂತರ", "ಅಡಿಕೆಯ ಪಾಲು"],
            rows: [
              ["ಪೂರ್ತಿ, ಸ್ವಚ್ಛ ಅಡಿಕೆ", "ಸುಮಾರು 82%"],
              ["ಅರ್ಧ ಸುಲಿದ (ನಾರು ಉಳಿದ)", "8.3% ರಿಂದ 8.9%"],
              ["ಸುಲಿಯದ", "7.6% ರಿಂದ 7.8%"],
              ["ಒಡೆದ", "1% ರಿಂದ 2%"],
            ],
            caption: "ಮೂರು ಹೆಚ್ಚು ಸಾಮರ್ಥ್ಯದ ಹಸಿ ಅಡಿಕೆ ಸುಲಿಯುವ ಯಂತ್ರಗಳ ICAR ಪರೀಕ್ಷೆ (Journal of Plantation Crops, 2020).",
          },
          { type: "p", text: "ಅಂದರೆ ಪ್ರತಿ 100 ಕೆಜಿಯಲ್ಲಿ ಸುಮಾರು 15 ರಿಂದ 18 ಕೆಜಿಗೆ ಇನ್ನೂ ಕೆಲಸ ಬೇಕು. ಈ ಪಾಲು ಯಂತ್ರ, ಅದರ ಸೆಟ್ಟಿಂಗ್ ಮತ್ತು ನೀವು ಹಾಕುವ ಅಡಿಕೆಯ ಮೇಲೆ ಬದಲಾಗುತ್ತದೆ." },
        ],
      },
      {
        heading: "ನಾರು ಏಕೆ ಉಳಿಯುತ್ತದೆ",
        blocks: [
          {
            type: "list",
            items: [
              "ಅಡಿಕೆಯ ಗಾತ್ರ. ತುಂಬಾ ಸಣ್ಣ ಅಥವಾ ತುಂಬಾ ದೊಡ್ಡ ಅಡಿಕೆ ಯಂತ್ರದ ಅಂತರಕ್ಕೆ ಸರಿಯಾಗಿ ಹೊಂದುವುದಿಲ್ಲ, ಸಿಪ್ಪೆ ಸಮವಾಗಿ ಹಿಡಿಯುವುದಿಲ್ಲ.",
              "ಬಲಿತಿರುವಿಕೆ. ಒಂದೇ ಗೊನೆಯಲ್ಲೂ ಕೆಲವು ಅಡಿಕೆಯ ಸಿಪ್ಪೆ ಹೆಚ್ಚು ಬಿಗಿಯಾಗಿರುತ್ತದೆ.",
              "ಯಂತ್ರದ ಸೆಟ್ಟಿಂಗ್ ಮತ್ತು ಸವೆತ. ವೇಗ, ಅಂತರ ಮತ್ತು ಸವೆದ ಭಾಗಗಳು ಎಷ್ಟು ಸಿಪ್ಪೆ ಬರುತ್ತದೆ ಎಂಬುದನ್ನು ಬದಲಿಸುತ್ತವೆ.",
              "ತುಂಬಾ ವೇಗವಾಗಿ ಹಾಕುವುದು. ಹೆಚ್ಚು ತುಂಬಿದ ಯಂತ್ರ ಹೆಚ್ಚು ಅರ್ಧ ಸುಲಿದ ಅಡಿಕೆ ಬಿಡುತ್ತದೆ.",
            ],
          },
        ],
      },
      {
        heading: "ಸಂಸ್ಕರಣಾ ಘಟಕಗಳು ಇಂದು ಹೇಗೆ ವಿಂಗಡಿಸುತ್ತವೆ",
        blocks: [
          { type: "p", text: "ಸುಲಿಯುವ ಯಂತ್ರದಿಂದ ಅಡಿಕೆ ಮತ್ತು ಸಿಪ್ಪೆ ಒಟ್ಟಿಗೆ ಬರುತ್ತವೆ. ಕೆಲಸಗಾರರು ಕೈಯಿಂದ ಆರಿಸಿ ಮೂರು ರಾಶಿ ಮಾಡುತ್ತಾರೆ:" },
          {
            type: "table",
            head: ["ರಾಶಿ", "ಏನು ಹೋಗುತ್ತದೆ", "ಮುಂದಿನ ಹೆಜ್ಜೆ"],
            rows: [
              ["ಸ್ವಚ್ಛ", "ನಾರು ಇಲ್ಲದ ಅಡಿಕೆ", "ಬೇಯಿಸಲು"],
              ["ನಾರು", "ಸ್ವಲ್ಪ ಸಿಪ್ಪೆ ಉಳಿದ ಅಡಿಕೆ", "ಕೈ ಅಥವಾ ಚಾಕುವಿನಿಂದ ಸುಲಿಯುವುದು, ಅಥವಾ ಯಂತ್ರಕ್ಕೆ ಮತ್ತೊಮ್ಮೆ ಹಾಕುವುದು"],
              ["ತಿರಸ್ಕೃತ", "ಬಿರುಕು, ಕೊಳೆತ ಅಥವಾ ಹೆಚ್ಚು ಹಾಳಾದ ಅಡಿಕೆ", "ಲಾಟ್‌ನಿಂದ ಹೊರಗೆ"],
            ],
          },
          { type: "p", text: "ಹೆಚ್ಚಿನ ಅಡಿಕೆ ಈಗಾಗಲೇ ಸ್ವಚ್ಛವಾಗಿರುತ್ತದೆ, ಆದ್ದರಿಂದ ಕೆಲಸಗಾರರ ಹೆಚ್ಚಿನ ಸಮಯ ಸುಲಿಯುವುದಕ್ಕಲ್ಲ, ನೋಡುವುದಕ್ಕೆ ಹೋಗುತ್ತದೆ. ನಮ್ಮ ಭಾಗದಲ್ಲಿ ಈ ಕೆಲಸಕ್ಕೆ ಕೆಜಿಗೆ ಸುಮಾರು ರೂ 3 ಕೂಲಿ." },
        ],
      },
      {
        heading: "ಕಡಿಮೆ ನಾರು ಮತ್ತು ಒಳ್ಳೆಯ ಲಾಟ್‌ಗೆ ಸಲಹೆಗಳು",
        blocks: [
          {
            type: "list",
            items: [
              "ಅಡಿಕೆ ಅಥವಾ ಸೆಟ್ಟಿಂಗ್ ಬದಲಾದಾಗೆಲ್ಲಾ ಮಾದರಿ ನೋಡಿ. 100 ಅಡಿಕೆಯಲ್ಲಿ ಸ್ವಚ್ಛ, ನಾರು ಮತ್ತು ತಿರಸ್ಕೃತ ಎಣಿಸಿ.",
              "ನಿಮ್ಮ ಯಂತ್ರಕ್ಕೆ ಆಗುವುದಾದರೆ, ಸುಲಿಯುವ ಮೊದಲು ಅಡಿಕೆಯನ್ನು ಗಾತ್ರದ ಪ್ರಕಾರ ಬೇರ್ಪಡಿಸಿ.",
              "ದೊಡ್ಡ ರಾಶಿಯಲ್ಲಲ್ಲ, ಸಮ ವೇಗದಲ್ಲಿ ಹಾಕಿ.",
              "ನಾರು ಮತ್ತು ತಿರಸ್ಕೃತ ಅಡಿಕೆಯನ್ನು ಬೇಯಿಸುವ ಬ್ಯಾಚ್‌ನಿಂದ ದೂರ ಇಡಿ. ಒಂದು ನಾರು ಅಡಿಕೆ ಬೇಯಿಸಿದ ಮೇಲೆ ಹೆಚ್ಚು ನಷ್ಟ ಮಾಡುತ್ತದೆ.",
              "ಎಣಿಕೆಯ ಪಕ್ಕದಲ್ಲೇ ಸೆಟ್ಟಿಂಗ್ ಬರೆದಿಡಿ. ಯಾವ ಅಡಿಕೆಗೆ ಯಾವ ಸೆಟ್ಟಿಂಗ್ ಸರಿ ಎಂದು ತಿಳಿಯುತ್ತದೆ.",
            ],
          },
          { type: "p", text: "ಬೇಯಿಸಿ ಒಣಗಿಸಿದ ಮೇಲೆ ಅಡಿಕೆಗೆ ಬಣ್ಣ, ಗಾತ್ರ ಮತ್ತು ದೋಷಗಳ ಮೇಲೆ ದರ್ಜೆ ಸಿಗುತ್ತದೆ. ಪ್ರತಿ ದರ್ಜೆಯ ಬೆಲೆಗೆ ನಮ್ಮ ಅಡಿಕೆ ದರ್ಜೆಗಳ ಮಾರ್ಗದರ್ಶಿ ನೋಡಿ." },
        ],
      },
      {
        heading: "AI ಮೂಲಕ ವಿಂಗಡಣೆ",
        blocks: [
          { type: "p", text: "Banas AI ಇದೇ ಹಂತಕ್ಕಾಗಿ Banas Areca Sorter ತಯಾರಿಸುತ್ತಿದೆ. ಇದು ಸುಲಿಯುವ ಯಂತ್ರದ ತಕ್ಷಣ ಕೂರುತ್ತದೆ: ಸ್ವಚ್ಛ ಅಡಿಕೆ ಬೇಯಿಸಲು, ನಾರು ಅಡಿಕೆ ಸುಲಿಯಲು, ತಿರಸ್ಕೃತ ಅಡಿಕೆ ಹೊರಗೆ. ಆಗ ಕೆಲಸಗಾರರು ಪ್ರತಿ ಅಡಿಕೆಯನ್ನು ನೋಡುವ ಬದಲು ಸುಲಿಯುವುದರಲ್ಲಿ ಸಮಯ ಕಳೆಯುತ್ತಾರೆ. ಇದು ಕರ್ನಾಟಕದ ಸಂಸ್ಕರಣಾ ಘಟಕಗಳ ಜೊತೆ ಅಭಿವೃದ್ಧಿಯಲ್ಲಿದೆ, ಕಾಯುವ ಪಟ್ಟಿ ತೆರೆದಿದೆ." },
        ],
      },
    ],
    faq: [
      {
        question: "ಸುಲಿದ ನಂತರ ಅಡಿಕೆಯಲ್ಲಿ ನಾರು ಏಕೆ ಉಳಿಯುತ್ತದೆ?",
        answer: "ಸುಲಿಯುವ ಯಂತ್ರ ಎಲ್ಲಾ ಅಡಿಕೆಯನ್ನು ಒಂದೇ ರೀತಿ ಹಿಡಿಯುವುದಿಲ್ಲ. ಅಡಿಕೆಯ ಗಾತ್ರ, ಬಲಿತಿರುವಿಕೆ, ಯಂತ್ರದ ಸೆಟ್ಟಿಂಗ್ ಮತ್ತು ಹಾಕುವ ವೇಗ ಎಲ್ಲವೂ ಪರಿಣಾಮ ಬೀರುತ್ತವೆ. ICAR ಪರೀಕ್ಷೆಯಲ್ಲಿ ಸುಮಾರು 8% ಹಸಿ ಅಡಿಕೆ ಅರ್ಧ ಸುಲಿದು, ಸುಮಾರು 8% ಸುಲಿಯದೆ ಬಂತು.",
      },
      {
        question: "ನಾರು ಅಡಿಕೆಯನ್ನು ಸಂಸ್ಕರಣಾ ಘಟಕಗಳು ಏನು ಮಾಡುತ್ತವೆ?",
        answer: "ಸುಲಿಯುವ ಯಂತ್ರದ ನಂತರ ಕೆಲಸಗಾರರು ಕೈಯಿಂದ ಆರಿಸುತ್ತಾರೆ. ನಾರು ಅಡಿಕೆಯನ್ನು ಕೈ ಅಥವಾ ಚಾಕುವಿನಿಂದ ಸುಲಿಯುತ್ತಾರೆ, ಅಥವಾ ಯಂತ್ರಕ್ಕೆ ಮತ್ತೆ ಹಾಕುತ್ತಾರೆ. ಬಿರುಕು ಅಥವಾ ಕೊಳೆತ ಅಡಿಕೆಯನ್ನು ಹೊರಗೆ ಹಾಕುತ್ತಾರೆ.",
      },
      {
        question: "ನಾರು ಅಡಿಕೆಯನ್ನು ಸ್ವಚ್ಛ ಅಡಿಕೆ ಜೊತೆ ಬೇಯಿಸಬಹುದೇ?",
        answer: "ಬೇಡ. ನಾರು ಮತ್ತು ಹಾಳಾದ ಅಡಿಕೆ ಇಡೀ ಬೇಯಿಸಿದ ಲಾಟ್‌ನ ದರ್ಜೆ ಇಳಿಸುತ್ತದೆ. ಅಡಿಕೆ ಹಸಿಯಾಗಿರುವಾಗಲೇ ಅವುಗಳನ್ನು ತೆಗೆಯಿರಿ.",
      },
      {
        question: "ಸುಲಿದ ಹಸಿ ಅಡಿಕೆಯನ್ನು ವಿಂಗಡಿಸುವ ಯಂತ್ರ ಇದೆಯೇ?",
        answer: "Banas AI ಸುಲಿದ ತಕ್ಷಣದ ಹಸಿ ಅಡಿಕೆಗಾಗಿ Banas Areca Sorter ತಯಾರಿಸುತ್ತಿದೆ. ಇದು ಕರ್ನಾಟಕದ ಸಂಸ್ಕರಣಾ ಘಟಕಗಳ ಜೊತೆ ಅಭಿವೃದ್ಧಿಯಲ್ಲಿದೆ. ನೀವು ಕಾಯುವ ಪಟ್ಟಿಗೆ ಸೇರಬಹುದು.",
      },
    ],
    sources: [
      {
        label: "Naik et al., Performance evaluation of high capacity dehusking equipment for green arecanut, Journal of Plantation Crops 48(2), 2020",
        url: "https://updatepublishing.com/journal/index.php/JPC/article/view/6371",
      },
      { label: "ICAR-CCARI ಅಡಿಕೆ ಮಾಹಿತಿ ಪತ್ರ", url: "https://ccari.icar.gov.in/Extension%20Folder%20No.%20107.pdf" },
    ],
  },
];

export const GUIDES: Record<Lang, Guide[]> = { en: GUIDES_EN, kn: GUIDES_KN };

export function getGuide(lang: Lang, slug: string): Guide | undefined {
  return GUIDES[lang].find((g) => g.slug === slug);
}
