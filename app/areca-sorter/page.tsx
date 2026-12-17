import type { Metadata } from "next";
import SorterPage from "components/SorterPage";
import { SORTER_COPY } from "components/sorter";
import { languageAlternates } from "components/i18n";

const t = SORTER_COPY.en;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: { canonical: "/areca-sorter", languages: languageAlternates("/areca-sorter") },
  openGraph: {
    title: "Banas Areca Sorter: AI sorter for fresh arecanut",
    description: "Clean nuts on, fibre nuts to peeling, rejects out. In development, waitlist open.",
    url: "https://www.banas-ai.com/areca-sorter",
  },
};

export default function ArecaSorterPage() {
  return <SorterPage lang="en" />;
}
