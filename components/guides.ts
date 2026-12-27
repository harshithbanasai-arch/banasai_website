// Guides at /guides and /guides/[slug]. English only for now.
// Each guide answers one question that areca farmers and processors search for,
// and links to the sorter page. The FAQ feeds both the visible list and the
// FAQPage JSON-LD, so edit it here only.
// Rules: plain words, no em dashes, every number has a source, and never
// describe how a Banas machine works (no mechanisms, hardware, models,
// accuracy figures or prices).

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

export const GUIDES: Guide[] = [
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

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
