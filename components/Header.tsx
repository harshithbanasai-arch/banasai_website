import Link from "next/link";
import Image from "next/image";
import { type Lang, localPath } from "./i18n";

const COPY = {
  en: {
    home: "Home",
    about: "About",
    ecosystem: "Ecosystem",
    sorter: "Areca Sorter",
    blog: "Blog",
    guides: "Guides",
    community: "Community",
    contact: "Contact",
    cta: "Join the waitlist",
    switchLabel: "ಕನ್ನಡ",
    switchAria: "ಕನ್ನಡದಲ್ಲಿ ಓದಿ",
  },
  kn: {
    home: "ಮುಖಪುಟ",
    about: "ನಮ್ಮ ಬಗ್ಗೆ",
    ecosystem: "ಉತ್ಪನ್ನಗಳು",
    sorter: "ವಿಂಗಡಣೆ ಯಂತ್ರ",
    blog: "ಬ್ಲಾಗ್",
    guides: "ಮಾರ್ಗದರ್ಶಿಗಳು",
    community: "ಸಮುದಾಯ",
    contact: "ಸಂಪರ್ಕ",
    cta: "ಕಾಯುವ ಪಟ್ಟಿ",
    switchLabel: "English",
    switchAria: "Read in English",
  },
};

const navLink =
  "hidden lg:inline-block text-sm text-body-text px-4 py-2 rounded-button hover:bg-background transition-colors font-inter";

interface HeaderProps {
  lang?: Lang;
  // The same page in the other language. Defaults to the other homepage.
  switchHref?: string;
}

export default function Header({ lang = "en", switchHref }: HeaderProps) {
  const t = COPY[lang];
  const otherHome = lang === "en" ? localPath("kn", "/") : "/";

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <div className="flex items-center">
          <Link href={localPath(lang, "/")} aria-label="Banas AI home">
            <Image
              src="/banas_logo.jpg"
              alt="Banas AI"
              width={180}
              height={60}
              priority
              className="h-11 w-auto object-contain"
            />
          </Link>
        </div>
        <nav className="flex items-center gap-2">
          <ul className="mr-2 flex items-center">
            <li>
              <Link href={localPath(lang, "/#about")} className={navLink}>
                {t.about}
              </Link>
            </li>
            <li>
              <Link href={localPath(lang, "/areca-sorter")} className={navLink}>
                {t.sorter}
              </Link>
            </li>
            <li>
              <Link href={localPath(lang, "/guides")} className={navLink}>
                {t.guides}
              </Link>
            </li>
            <li>
              <Link href="/blog" className={navLink}>
                {t.blog}
              </Link>
            </li>
            <li>
              <a
                href="https://banas-intel-api-1083326444190.asia-south1.run.app/"
                target="_blank"
                rel="noopener noreferrer"
                className={navLink}
              >
                Banas Intelligence
              </a>
            </li>
            <li>
              <Link href={localPath(lang, "/contact")} className={navLink}>
                {t.contact}
              </Link>
            </li>
            <li>
              <Link
                href={switchHref ?? otherHome}
                hrefLang={lang === "en" ? "kn" : "en"}
                lang={lang === "en" ? "kn" : "en"}
                aria-label={t.switchAria}
                className="rounded-button px-3 py-2 font-inter text-sm font-medium text-primary transition-colors hover:bg-background"
              >
                {t.switchLabel}
              </Link>
            </li>
          </ul>
          <Link href={localPath(lang, "/contact?interest=sorter")} className="whitespace-nowrap rounded-full bg-primary px-5 py-2.5 font-inter text-sm font-medium text-white transition-colors hover:bg-primary-hover">
            {t.cta}
          </Link>
        </nav>
      </div>
    </header>
  );
}
