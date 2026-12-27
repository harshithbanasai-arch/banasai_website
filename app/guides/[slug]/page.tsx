import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GuidePage from "components/GuidePage";
import { GUIDES, getGuide } from "components/guides";
import { languageAlternates, localPath } from "components/i18n";

type Params = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.en.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const guide = getGuide("en", params.slug);
  if (!guide) return {};
  const path = localPath("en", `/guides/${guide.slug}`);
  return {
    title: guide.metaTitle,
    description: guide.description,
    alternates: { canonical: path, languages: languageAlternates(`/guides/${guide.slug}`) },
    openGraph: {
      type: "article",
      url: path,
      title: guide.title,
      description: guide.description,
      publishedTime: guide.published,
      modifiedTime: guide.updated,
    },
  };
}

export default function Page({ params }: Params) {
  const guide = getGuide("en", params.slug);
  if (!guide) notFound();
  return <GuidePage guide={guide} lang="en" />;
}
