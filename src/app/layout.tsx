import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://bernades-portfolio.vercel.app";
const title = "Stephanie Bernades — Software Engineer";
const description =
  "CS student at Hunter College, CUNY. Backend-focused software engineer working with Python, AWS, and data pipelines.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
