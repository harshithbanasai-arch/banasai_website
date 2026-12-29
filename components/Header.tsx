import Link from "next/link";
import Image from "next/image";
import { FaChevronDown, FaBars } from "react-icons/fa";
import { type Lang, localPath } from "./i18n";
import { navGroups, type NavItem } from "./nav";

const COPY = {
  en: { cta: "Join the waitlist", menu: "Menu", switchLabel: "ಕನ್ನಡ", switchAria: "ಕನ್ನಡದಲ್ಲಿ ಓದಿ" },
  kn: { cta: "ಕಾಯುವ ಪಟ್ಟಿ", menu: "ಮೆನು", switchLabel: "English", switchAria: "Read in English" },
};

function NavLink({ item, className, children }: { item: NavItem; className: string; children: React.ReactNode }) {
  return item.external ? (
    <a href={item.href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  ) : (
    <Link href={item.href} className={className}>
      {children}
    </Link>
  );
}

interface HeaderProps {
  lang?: Lang;
  // The same page in the other language. Defaults to the other homepage.
  switchHref?: string;
}

// Desktop: Products / Resources / Company dropdowns that open on hover or keyboard focus (CSS only).
// Mobile: a <details> menu with the same groups, so no client JavaScript is needed.
export default function Header({ lang = "en", switchHref }: HeaderProps) {
  const t = COPY[lang];
  const groups = navGroups(lang);
  const otherHome = lang === "en" ? localPath("kn", "/") : "/";
  const switchLink = (
    <Link
      href={switchHref ?? otherHome}
      hrefLang={lang === "en" ? "kn" : "en"}
      lang={lang === "en" ? "kn" : "en"}
      aria-label={t.switchAria}
      className="rounded-button px-3 py-2 font-inter text-sm font-medium text-primary transition-colors hover:bg-background"
    >
      {t.switchLabel}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link href={localPath(lang, "/")} aria-label="Banas AI home" className="shrink-0">
          <Image src="/banas_logo.jpg" alt="Banas AI" width={180} height={60} priority className="h-11 w-auto object-contain" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {groups.map((group) => (
            <div key={group.label} className="group relative">
              <button
                type="button"
                aria-haspopup="true"
                className="flex items-center gap-1.5 rounded-button px-4 py-2 font-inter text-sm text-body-text transition-colors hover:bg-background group-focus-within:bg-background"
              >
                {group.label}
                <FaChevronDown className="h-3 w-3 text-muted-text transition-transform group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden />
              </button>
              <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-opacity group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                <ul className="w-80 rounded-card border border-border bg-white p-2 shadow-lg">
                  {group.items.map((item) => (
                    <li key={item.label}>
                      <NavLink item={item} className="block rounded-button px-4 py-3 transition-colors hover:bg-background focus:bg-background focus:outline-none">
                        <span className="block font-sora text-sm font-semibold text-body-text">
                          {item.label}
                          {item.external && <span aria-hidden> ↗</span>}
                        </span>
                        {item.desc && <span className="mt-0.5 block font-inter text-xs text-muted-text">{item.desc}</span>}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden lg:block">{switchLink}</div>
          <Link
            href={localPath(lang, "/contact?interest=sorter")}
            className="hidden whitespace-nowrap rounded-full bg-primary px-5 py-2.5 font-inter text-sm font-medium text-white transition-colors hover:bg-primary-hover sm:inline-block"
          >
            {t.cta}
          </Link>
          <details className="group relative lg:hidden">
            <summary className="flex cursor-pointer list-none items-center gap-2 rounded-button px-3 py-2 font-inter text-sm text-body-text hover:bg-background [&::-webkit-details-marker]:hidden">
              <FaBars className="h-4 w-4" aria-hidden />
              {t.menu}
            </summary>
            <div className="absolute right-0 top-full mt-2 max-h-[80vh] w-[min(22rem,calc(100vw-2.5rem))] overflow-y-auto rounded-card border border-border bg-white p-4 shadow-lg">
              {groups.map((group) => (
                <div key={group.label} className="mb-4">
                  <p className="label-text">{group.label}</p>
                  <ul className="mt-1">
                    {group.items.map((item) => (
                      <li key={item.label}>
                        <NavLink item={item} className="block rounded-button px-2 py-2 font-inter text-sm text-body-text hover:bg-background">
                          {item.label}
                          {item.external && <span aria-hidden> ↗</span>}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="flex items-center justify-between border-t border-border pt-3">
                {switchLink}
                <Link href={localPath(lang, "/contact?interest=sorter")} className="rounded-full bg-primary px-4 py-2 font-inter text-sm font-medium text-white">
                  {t.cta}
                </Link>
              </div>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
