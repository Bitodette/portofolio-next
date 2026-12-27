import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import SiteFooter from "./components/SiteFooter";
import ProjectPreview from "./components/ProjectPreview";
import { siteUrl } from "./data/links";
import { body, display } from "./fonts";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Faried",
  description:
    "Full-stack web apps, AI experiments, and whatever else I feel like building.",
  openGraph: { type: "website", siteName: "Faried" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} antialiased`}>
      <body>
        <Navbar />
        {children}
        <SiteFooter />
        <ProjectPreview />
      </body>
    </html>
  );
}
