import Link from "next/link";
import { AiOutlineX, AiOutlineLinkedin, AiOutlineWhatsApp } from "react-icons/ai";
import { WHATSAPP_COMMUNITY_URL } from "./community";
import { type Lang } from "./i18n";
import { navGroups } from "./nav";

const COPY = {
  en: {
    tagline: "Physical AI for agri-food processing",
    location: "Rooted in farming. Operating between Dublin and Karnataka (Bengaluru).",
    rights: "All rights reserved.",
  },
  kn: {
    tagline: "ಕೃಷಿ ಆಹಾರ ಸಂಸ್ಕರಣೆಗೆ Physical AI",
    location: "ಕೃಷಿಯಲ್ಲಿ ಬೇರೂರಿದ ಸಂಸ್ಥೆ. ಡಬ್ಲಿನ್ ಮತ್ತು ಕರ್ನಾಟಕದಿಂದ (ಬೆಂಗಳೂರು) ಕೆಲಸ ಮಾಡುತ್ತೇವೆ.",
    rights: "ಎಲ್ಲ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.",
  },
};

// Brand block + one column per menu group (same structure as the header), like most product company sites.
const Footer = ({ lang = "en" }: { lang?: Lang }) => {
  const t = COPY[lang];
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface py-12 text-muted-text">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <p className="font-sora text-lg font-semibold text-body-text">Banas AI</p>
            <p className="mt-1 font-inter text-sm">{t.tagline}</p>
            <p className="mt-2 font-inter text-xs">{t.location}</p>
            <a href="mailto:contact@banas-ai.com" className="mt-3 inline-block font-inter text-sm hover:text-primary">
              contact@banas-ai.com
            </a>
            <div className="mt-4 flex space-x-4">
              <a href={WHATSAPP_COMMUNITY_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp community" className="transition-colors hover:text-primary">
                <AiOutlineWhatsApp className="h-5 w-5" />
              </a>
              <a href="https://www.linkedin.com/company/banasai/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-primary">
                <AiOutlineLinkedin className="h-5 w-5" />
              </a>
              <a href="https://x.com/banas_ai" target="_blank" rel="noopener noreferrer" aria-label="X (formerly Twitter)" className="transition-colors hover:text-primary">
                <AiOutlineX className="h-5 w-5" />
              </a>
            </div>
          </div>
          {navGroups(lang).map((group) => (
            <div key={group.label}>
              <p className="font-sora text-sm font-semibold text-body-text">{group.label}</p>
              <ul className="mt-3 space-y-2 font-inter text-sm">
                {group.items.map((item) => (
                  <li key={item.label}>
                    {item.external ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-primary">
                        {item.label}
                      </a>
                    ) : (
                      <Link href={item.href} className="transition-colors hover:text-primary">
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 border-t border-border pt-6 text-center font-inter text-sm">
          <p>&copy; {currentYear} Banas AI. {t.rights}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
