import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hook-forge.app"),
  title: {
    default: "Hook Forge — AI-Powered Ad Hooks for D2C Founders",
    template: "%s · Hook Forge",
  },
  description:
    "Generate 50+ scroll-stopping ad hooks, Meta concepts, TikTok openers, and UGC ideas tailored to your D2C brand in under 30 seconds. Free. By Yuvaan Technologies.",
  keywords: [
    "D2C marketing",
    "ad hooks",
    "Meta ads",
    "TikTok hooks",
    "UGC concepts",
    "ecommerce",
    "ad creative",
    "Yuvaan Technologies",
  ],
  openGraph: {
    title: "Hook Forge — AI-Powered Ad Hooks for D2C Founders",
    description:
      "Stop staring at a blank doc. Generate 50+ scroll-stopping hooks tailored to your brand and niche. Free.",
    type: "website",
    siteName: "Hook Forge",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hook Forge — AI-Powered Ad Hooks for D2C Founders",
    description:
      "Generate 50+ tailored ad hooks for your D2C brand in under 30 seconds. Free.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${montserrat.variable} ${poppins.variable}`}>
      <body className="font-sans bg-white text-ink antialiased">{children}</body>
    </html>
  );
}
