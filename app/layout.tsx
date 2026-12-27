import type { Metadata, Viewport } from "next";
import "styles/globals.css";
import { Analytics } from "@vercel/analytics/next";

// Production origin. Update if the site is served from a different domain.
const SITE_URL = "https://www.banas-ai.com";

export const viewport: Viewport = {
  themeColor: "#1B2A6B",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Banas AI: physical AI for agri-food processing",
    template: "%s | Banas AI",
  },
  description:
    "Banas AI builds AI-powered machines for agri-food processing. Our first machine sorts fresh arecanut after dehusking. Plus Banas Intelligence, free arecanut market forecasts.",
  applicationName: "Banas AI",
  authors: [{ name: "Banas AI" }],
  creator: "Banas AI",
  publisher: "Banas AI",
  keywords: [
    "Banas AI",
    "physical AI company India",
    "AI sorting machine food processing",
    "AI-powered machines agri-food processing",
    "Banas Intelligence",
    "arecanut price forecast",
    "free arecanut market intelligence",
    "arecanut sorting machine",
    "fresh arecanut sorter",
    "physical AI agriculture",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Banas AI",
    title: "Banas AI: physical AI for agri-food processing",
    description:
      "AI-powered machines for agri-food processing, starting with a sorter for fresh arecanut. Join the waitlist.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Banas AI: Banas Intelligence and physical AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Banas AI: physical AI for agri-food processing",
    description:
      "AI-powered machines for agri-food processing, starting with a sorter for fresh arecanut.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/banas_logo_no_text.jpg", type: "image/jpeg" }],
    shortcut: "/banas_logo_no_text.jpg",
    apple: "/banas_logo_no_text.jpg",
  },
  category: "technology",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Banas AI",
  legalName: "Banas Intelligence Private Limited",
  url: SITE_URL,
  logo: `${SITE_URL}/banas_logo.jpg`,
  description:
    "Banas AI is a physical AI company building AI-powered machines for agri-food processing. Its first machine is the Banas Areca Sorter, an AI sorter for fresh arecanut after dehusking (in development). It also runs Banas Intelligence, a free market forecasting tool for the arecanut community.",
  email: "contact@banas-ai.com",
  address: { "@type": "PostalAddress", addressRegion: "Karnataka", addressCountry: "IN" },
  knowsAbout: [
    "Arecanut sorting",
    "Arecanut grading",
    "Fresh arecanut dehusking",
    "Arecanut market forecasting",
    "Physical AI",
  ],
  areaServed: ["IN"],
  sameAs: ["https://www.linkedin.com/company/banasai/", "https://x.com/banas_ai"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Mono:ital,wght@0,400;0,500;1,400&family=Inter:wght@300;400;500;600;700&family=Sora:wght@400;500;600;700;800&family=Noto+Sans+Kannada:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-body-text min-h-screen font-inter">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
