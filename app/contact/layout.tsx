import type { Metadata } from "next";
import { languageAlternates } from "components/i18n";

export const metadata: Metadata = {
  title: "Join the Waitlist",
  description:
    "Join the waitlist for the Banas Areca Sorter or Banas Grading, or get in touch at contact@banas-ai.com.",
  alternates: { canonical: "/contact", languages: languageAlternates("/contact") },
  openGraph: {
    title: "Join the Waitlist | Banas AI",
    description: "Join the waitlist for the Banas Areca Sorter or Banas Grading.",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
