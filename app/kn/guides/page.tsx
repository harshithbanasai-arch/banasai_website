import type { Metadata } from "next";
import GuidesIndex from "components/GuidesIndex";
import { GUIDE_UI } from "components/GuidePage";
import { languageAlternates } from "components/i18n";

const t = GUIDE_UI.kn;

export const metadata: Metadata = {
  title: t.indexMetaTitle,
  description: t.indexMetaDescription,
  alternates: { canonical: "/kn/guides", languages: languageAlternates("/guides") },
};

export default function Page() {
  return <GuidesIndex lang="kn" />;
}
