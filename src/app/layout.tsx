import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Layout from "@/components/Layout";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DigiGrow - Digital Marketing Agency",
  description:
    "Empowering businesses with cutting-edge digital marketing solutions. We help you grow your online presence and achieve sustainable success through strategic marketing initiatives.",
  keywords:
    "digital marketing, SEO, social media marketing, PPC, content marketing, web design, analytics",
  authors: [{ name: "DigitalPro Team" }],
  creator: "DigitalPro",
  publisher: "DigitalPro",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://digitalpro.com"),
  openGraph: {
    title: "DigitalPro - Digital Marketing Agency",
    description:
      "Empowering businesses with cutting-edge digital marketing solutions. We help you grow your online presence and achieve sustainable success.",
    url: "https://digitalpro.com",
    siteName: "DigitalPro",
    images: [
      {
        url: "/Logo.jpg",
        width: 1200,
        height: 630,
        alt: "DigitalPro - Digital Marketing Agency",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DigitalPro - Digital Marketing Agency",
    description:
      "Empowering businesses with cutting-edge digital marketing solutions.",
    images: ["/Logo.jpg"],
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
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={inter.className}>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
