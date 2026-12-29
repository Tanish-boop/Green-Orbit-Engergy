import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NEXGREEN RENEWABLE ENERGY PRIVATE LIMITED | Govt. Approved CleanTech Startup",
  description: "Govt. Approved CleanTech Startup. Professional solar panel cleaning, health diagnostics, rooftop dismantling & certified e-waste recycling in Pune & PCMC, Maharashtra.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://nexgreenrenew.com"),
  keywords: [
    "NEXGREEN RENEWABLE ENERGY PRIVATE LIMITED",
    "NexGreen Renewable Energy",
    "Govt Approved CleanTech Startup",
    "Solar Panel Cleaning Pune",
    "Solar Maintenance PCMC",
    "Solar Health Checkup",
    "E-Waste Management Pune",
    "DPIIT Recognized Startup"
  ],
  openGraph: {
    title: "NEXGREEN RENEWABLE ENERGY PRIVATE LIMITED",
    description: "Govt. Approved CleanTech Startup — Professional solar panel cleaning, health diagnostics, rooftop dismantling & certified e-waste recycling.",
    url: "https://nexgreenrenew.com",
    siteName: "NexGreen Renewable Energy",
    images: [
      {
        url: "/logo.png",
        width: 1156,
        height: 794,
        alt: "NEXGREEN RENEWABLE ENERGY PRIVATE LIMITED Logo",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || "google-site-verification-placeholder",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased font-sans"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
// Trigger build for public deployment
