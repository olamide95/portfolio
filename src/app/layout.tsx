import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Philip Olamide | Senior Software Engineer — Mobile & Web",
  description:
    "Senior Software Engineer with 7+ years building high-impact mobile and web products across Fintech, E-commerce, ERP, and Logistics. Flutter · React · Next.js · Node.js.",
  keywords: [
    "Senior Software Engineer",
    "Flutter Developer",
    "React Developer",
    "Next.js",
    "Mobile Developer",
    "Android iOS",
    "Fintech",
    "Remote Engineer",
    "Nigeria Engineer",
  ],
  authors: [{ name: "Philip Olamide" }],
  creator: "Philip Olamide",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://philip-olamide.dev",
    title: "Philip Olamide | Senior Software Engineer",
    description:
      "7+ years building production-grade mobile & web platforms across Fintech, ERP, Logistics, and E-commerce.",
    siteName: "Philip Olamide Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Philip Olamide | Senior Software Engineer",
    description:
      "7+ years building production-grade mobile & web platforms across Fintech, ERP, Logistics, and E-commerce.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
