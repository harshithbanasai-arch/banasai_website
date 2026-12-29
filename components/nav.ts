import { WHATSAPP_COMMUNITY_URL } from "./community";
import { type Lang, localPath } from "./i18n";

// One menu definition shared by the header (dropdowns + mobile menu) and the footer columns.
// Banas Intelligence opens the external app in a new tab (external: true).
export const INTEL_URL = "https://banas-intel-api-1083326444190.asia-south1.run.app/";

export type NavItem = { label: string; desc?: string; href: string; external?: boolean };
export type NavGroup = { label: string; items: NavItem[] };

const LABELS = {
  en: {
    products: "Products",
    sorter: ["Banas Areca Sorter", "AI sorter for fresh arecanut after dehusking"],
    intel: ["Banas Intelligence", "Free arecanut market forecasts"],
    allProducts: ["All products", "Everything we build, in one place"],
    resources: "Resources",
    guides: ["Guides", "Arecanut grades, dehusking and sorting"],
    blog: ["Blog", "Market updates and crop care news"],
    hub: ["Resource center", "Guides and posts together"],
    company: "Company",
    about: ["About us", "Who we are and what we build"],
    community: ["Community", "Free growers' group on WhatsApp"],
    contact: ["Contact", "Talk to us or join the waitlist"],
  },
  kn: {
    products: "ಉತ್ಪನ್ನಗಳು",
    sorter: ["Banas Areca Sorter", "ಸುಲಿದ ಹಸಿ ಅಡಿಕೆಗೆ AI ವಿಂಗಡಣೆ ಯಂತ್ರ"],
    intel: ["Banas Intelligence", "ಉಚಿತ ಅಡಿಕೆ ಮಾರುಕಟ್ಟೆ ಮುನ್ಸೂಚನೆ"],
    allProducts: ["ಎಲ್ಲಾ ಉತ್ಪನ್ನಗಳು", "ನಾವು ತಯಾರಿಸುವ ಎಲ್ಲವೂ ಒಂದೇ ಕಡೆ"],
    resources: "ಮಾಹಿತಿ",
    guides: ["ಮಾರ್ಗದರ್ಶಿಗಳು", "ಅಡಿಕೆ ದರ್ಜೆ, ಸುಲಿಯುವಿಕೆ ಮತ್ತು ವಿಂಗಡಣೆ"],
    blog: ["ಬ್ಲಾಗ್", "ಮಾರುಕಟ್ಟೆ ಮತ್ತು ಬೆಳೆ ಆರೈಕೆ ಸುದ್ದಿ (ಇಂಗ್ಲಿಷ್)"],
    hub: ["ಮಾಹಿತಿ ಕೇಂದ್ರ", "ಮಾರ್ಗದರ್ಶಿಗಳು ಮತ್ತು ಬರಹಗಳು ಒಟ್ಟಿಗೆ"],
    company: "ಸಂಸ್ಥೆ",
    about: ["ನಮ್ಮ ಬಗ್ಗೆ", "ನಾವು ಯಾರು, ಏನು ತಯಾರಿಸುತ್ತೇವೆ"],
    community: ["ಸಮುದಾಯ", "WhatsApp ನಲ್ಲಿ ಉಚಿತ ಬೆಳೆಗಾರರ ಗುಂಪು"],
    contact: ["ಸಂಪರ್ಕ", "ನಮ್ಮೊಂದಿಗೆ ಮಾತನಾಡಿ ಅಥವಾ ಕಾಯುವ ಪಟ್ಟಿಗೆ ಸೇರಿ"],
  },
};

function item([label, desc]: string[], href: string, external = false): NavItem {
  return { label, desc, href, external };
}

export function navGroups(lang: Lang): NavGroup[] {
  const l = LABELS[lang];
  return [
    {
      label: l.products,
      items: [
        item(l.sorter, localPath(lang, "/areca-sorter")),
        item(l.intel, INTEL_URL, true),
        item(l.allProducts, localPath(lang, "/products")),
      ],
    },
    {
      label: l.resources,
      items: [
        item(l.guides, localPath(lang, "/guides")),
        item(l.blog, "/blog"),
        item(l.hub, localPath(lang, "/resources")),
      ],
    },
    {
      label: l.company,
      items: [
        item(l.about, localPath(lang, "/#about")),
        item(l.community, WHATSAPP_COMMUNITY_URL, true),
        item(l.contact, localPath(lang, "/contact")),
      ],
    },
  ];
}
