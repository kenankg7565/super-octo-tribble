import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import AppShell from "@/components/AppShell";
import { CONTACT } from "@/data/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#111111",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.erkanlarturizm.com"),
  title: {
    default: "Erkanlar Turizm | Kurumsal Taşımacılık — Kocaeli'de 40 Yıldır",
    template: "%s | Erkanlar Turizm",
  },
  description:
    "1986'dan beri Kocaeli, Gebze, Dilovası, İzmit ve İstanbul hattında personel servisi, öğrenci servisi, VIP transfer, havalimanı transferi ve kurumsal filo kiralama.",
  keywords: [
    "Erkanlar Turizm",
    "Kocaeli personel servisi",
    "Dilovası personel servisi",
    "Gebze personel servisi",
    "Kocaeli öğrenci servisi",
    "VIP transfer Kocaeli",
    "havalimanı transferi",
    "turizm taşımacılığı",
    "kurumsal filo kiralama",
  ],
  alternates: {
    canonical: "https://www.erkanlarturizm.com",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://www.erkanlarturizm.com",
    siteName: "Erkanlar Turizm",
    title: "Erkanlar Turizm | Kurumsal Taşımacılık — Kocaeli'de 40 Yıldır",
    description:
      "Personel servisi, öğrenci servisi, VIP transfer, havalimanı transferi ve turizm taşımacılığında 1986'dan beri güvenli çözüm ortağınız.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Erkanlar Turizm — Kurumsal Taşımacılık",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@erkanlartur",
    title: "Erkanlar Turizm | Kurumsal Taşımacılık",
    description:
      "1986'dan beri Kocaeli ve çevresinde personel, öğrenci, VIP ve kurumsal taşımacılık hizmetleri.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TransportationService",
  name: CONTACT.company,
  url: "https://www.erkanlarturizm.com",
  logo: "https://www.erkanlarturizm.com/images/erkanlar-logo.jpg",
  image: "https://www.erkanlarturizm.com/og-image.jpg",
  description:
    "1986'dan beri Kocaeli'de personel servisi, öğrenci servisi, VIP transfer, havalimanı transferi ve kurumsal taşımacılık hizmetleri.",
  telephone: CONTACT.phoneHref,
  email: CONTACT.email,
  foundingDate: "1986",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Orhangazi, 228. Sk. No:3",
    addressLocality: "Dilovası",
    addressRegion: "Kocaeli",
    postalCode: "41000",
    addressCountry: "TR",
  },
  areaServed: ["Kocaeli", "Dilovası", "Gebze", "İzmit", "İstanbul"],
  openingHours: ["Mo-Fr 08:00-18:00", "Sa 09:00-14:00"],
  sameAs: [CONTACT.youtube, CONTACT.facebook, CONTACT.x],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${inter.variable} ${jakarta.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
