
import type { Metadata } from "next";
import "@fontsource-variable/archivo/standard.css";
import "@fontsource-variable/roboto/standard.css";
import "@fontsource-variable/roboto/standard-italic.css";
import "@fontsource/kalam/400.css";
import "@fontsource/kalam/700.css";
import "@fontsource/noto-serif/900.css";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import {
  DEVELOPER_NAME,
  FACEBOOK_URL,
  FSSAI,
  GSTIN,
  INSTAGRAM_URL,
  OWNER_NAME,
  PHONE_TEL,
  PLAY_STORE_URL,
  SUPPORT_EMAIL,
} from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.delitofoods.com"),
  title: {
    default: "Delito Foods: Food Delivery App in Hathras",
    template: "%s | Delito Foods",
  },
  description:
    "Delito (Delito Foods) is the food delivery app from Hathras, Uttar Pradesh. Order from 40+ local restaurants and street food stalls with no delivery fee and no platform fee.",
  keywords: [
    "delito",
    "delitofoods",
    "delito foods",
    "delito app",
    "food delivery Hathras",
    "online food order",
    "restaurant delivery",
    "street food online",
    "food delivery app Hathras",
    "Delito Hathras",
  ],
  applicationName: "Delito",
  authors: [{ name: "Delito Foods" }, { name: DEVELOPER_NAME, url: "https://www.delitofoods.com/humans.txt" }],
  creator: DEVELOPER_NAME,
  publisher: "Delito Foods",
  other: {
    developer: DEVELOPER_NAME,
    designer: DEVELOPER_NAME,
  },
  openGraph: {
    title: "Delito Foods: Food Delivery App in Hathras",
    description:
      "Order from Hathras restaurants and street food stalls on Delito, with no delivery fee and no platform fee.",
    url: "https://www.delitofoods.com",
    siteName: "Delito Foods",
    images: [
      {
        url: "/images/delito.png",
        width: 800,
        height: 600,
        alt: "Delito Foods logo",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Delito Foods: Food Delivery App in Hathras",
    description:
      "Order from Hathras restaurants and street food stalls on Delito, with no delivery fee and no platform fee.",
    images: ["/images/delito.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/images/delito_favico.png",
    apple: "/images/delito_favico.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  /* Structured data for Google. Rendered as a plain <script> so it is in the HTML that Google first downloads
     (next/script injects it later in the browser, which search engines may never see). */
  const SITE = "https://www.delitofoods.com";
  const ORG_ID = `${SITE}/#organization`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: "Delito Foods",
        alternateName: ["Delito", "delitofoods", "Delito Food Delivery", "Delito Hathras"],
        url: SITE,
        logo: {
          "@type": "ImageObject",
          url: `${SITE}/images/delito.png`,
        },
        image: `${SITE}/images/delito.png`,
        description:
          "Delito is a food delivery app based in Hathras, Uttar Pradesh, India. Customers order from local restaurants and street food stalls with no delivery fee and no platform fee. Delito is a sole proprietorship owned and run by Deepanshu Verma.",
        founder: { "@type": "Person", name: OWNER_NAME },
        email: SUPPORT_EMAIL,
        telephone: PHONE_TEL.replace("tel:", ""),
        taxID: GSTIN,
        identifier: [
          { "@type": "PropertyValue", propertyID: "GSTIN", value: GSTIN },
          { "@type": "PropertyValue", propertyID: "FSSAI", value: FSSAI },
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: "Verma Colony, Gali No. 1",
          addressLocality: "Hathras",
          addressRegion: "Uttar Pradesh",
          postalCode: "204101",
          addressCountry: "IN",
        },
        areaServed: { "@type": "City", name: "Hathras" },
        knowsAbout: ["Food delivery", "Hathras restaurants", "Street food delivery"],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          telephone: PHONE_TEL.replace("tel:", ""),
          email: SUPPORT_EMAIL,
          areaServed: "IN",
          availableLanguage: ["en", "hi"],
          hoursAvailable: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            opens: "09:00",
            closes: "22:00",
          },
        },
        sameAs: [INSTAGRAM_URL, FACEBOOK_URL, PLAY_STORE_URL],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        name: "Delito Foods",
        alternateName: ["Delito", "delitofoods"],
        url: SITE,
        inLanguage: "en-IN",
        publisher: { "@id": ORG_ID },
        creator: { "@id": `${SITE}/#developer` },
      },
      {
        "@type": "Person",
        "@id": `${SITE}/#developer`,
        name: DEVELOPER_NAME,
        jobTitle: "Web developer",
        description: "Designed and developed the Delito Foods website (delitofoods.com).",
      },
      {
        "@type": "MobileApplication",
        "@id": `${SITE}/#app`,
        name: "Delito: Food Delivery in Hathras",
        operatingSystem: "Android",
        applicationCategory: "LifestyleApplication",
        url: PLAY_STORE_URL,
        installUrl: PLAY_STORE_URL,
        offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
        publisher: { "@id": ORG_ID },
      },
    ],
  };
  return (
    <html lang="en-IN" className="h-full antialiased" data-scroll-behavior="smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className="dl min-h-full flex flex-col">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}

