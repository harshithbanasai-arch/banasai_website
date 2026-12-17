import type { Metadata } from "next";
import SorterPage from "components/SorterPage";
import { SORTER_COPY } from "components/sorter";
import { languageAlternates } from "components/i18n";

const t = SORTER_COPY.kn;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: { canonical: "/kn/areca-sorter", languages: languageAlternates("/areca-sorter") },
  openGraph: {
    title: `Banas Areca Sorter: ${t.metaTitle}`,
    description: t.metaDescription,
    url: "https://www.banas-ai.com/kn/areca-sorter",
    locale: "kn_IN",
  },
};

export default function ArecaSorterKannadaPage() {
  return <SorterPage lang="kn" />;
}
