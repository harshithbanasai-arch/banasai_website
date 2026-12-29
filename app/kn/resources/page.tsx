import type { Metadata } from "next";
import LearnPage, { LEARN_COPY } from "components/LearnPage";
import { languageAlternates } from "components/i18n";

// Must be a literal for Next.js; keep in step with BLOG_REVALIDATE.
export const revalidate = 300;

const t = LEARN_COPY.kn;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: { canonical: "/kn/resources", languages: languageAlternates("/resources") },
};

export default function Page() {
  return <LearnPage lang="kn" />;
}
