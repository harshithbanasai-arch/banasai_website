import type { Metadata } from "next";
import ProductsPage, { PRODUCTS_COPY } from "components/ProductsPage";
import { languageAlternates } from "components/i18n";

const t = PRODUCTS_COPY.kn;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: { canonical: "/kn/products", languages: languageAlternates("/products") },
};

export default function Page() {
  return <ProductsPage lang="kn" />;
}
