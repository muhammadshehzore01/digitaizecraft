/**
 * Centralized SEO & Schema helper module for DigitizeCraft
 */

export const SITE_CONFIG = {
  name: "DigitizeCraft",
  domain: "https://digitizecraft.com",
  legalName: "DigitizeCraft Embroidery & Vector Technologies Inc.",
  logo: "https://digitizecraft.com/logo.png",
  telephone: "+1-800-555-CRAFT",
  email: "orders@digitizecraft.com",
  address: {
    streetAddress: "100 Fashion Avenue, Suite 1200",
    addressLocality: "Los Angeles",
    addressRegion: "CA",
    postalCode: "90015",
    addressCountry: "US"
  }
};

export function buildMetadata({ title, description, image, canonical, type = "website" }) {
  const metaTitle = title || "DigitizeCraft | Professional Embroidery Digitizing & Vector Service";
  const metaDesc = description || "USA embroidery digitizing and vector conversion service. Fast 2-4 hr turnaround, 100% stitch trial guarantee for Tajima, Barudan & Brother machines.";
  const metaImage = image || "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=1200&q=80";
  const metaUrl = canonical ? `${SITE_CONFIG.domain}${canonical}` : SITE_CONFIG.domain;

  return {
    title: metaTitle,
    description: metaDesc,
    canonical: metaUrl,
    openGraph: {
      title: metaTitle,
      description: metaDesc,
      url: metaUrl,
      siteName: SITE_CONFIG.name,
      images: [{ url: metaImage, width: 1200, height: 630, alt: metaTitle }],
      type
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDesc,
      images: [metaImage]
    }
  };
}
