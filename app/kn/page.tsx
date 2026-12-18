import type { Metadata } from "next";
import HomePage from "components/HomePage";
import { languageAlternates } from "components/i18n";

const title = "Banas AI: ಕೃಷಿ ಮತ್ತು ಆಹಾರ ಸಂಸ್ಕರಣೆಗೆ AI ಯಂತ್ರಗಳು";
const description =
  "ಕೃಷಿ ಮತ್ತು ಆಹಾರ ಸಂಸ್ಕರಣೆಗೆ AI ಯಂತ್ರಗಳು. ನಮ್ಮ ಮೊದಲ ಯಂತ್ರ ಸುಲಿದ ಹಸಿ ಅಡಿಕೆಯನ್ನು ವಿಂಗಡಿಸುತ್ತದೆ. ಜೊತೆಗೆ ಅಡಿಕೆ ಬೆಳೆಗಾರರಿಗೆ ಉಚಿತ Banas Intelligence.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/kn", languages: languageAlternates("/") },
  openGraph: {
    type: "website",
    locale: "kn_IN",
    url: "/kn",
    siteName: "Banas AI",
    title,
    description,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Banas AI" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

export default function KannadaHomePage() {
  return <HomePage lang="kn" switchHref="/" />;
}
