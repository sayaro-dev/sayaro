import type { Metadata } from "next";
import localFont from "next/font/local";
import { Inter, Fragment_Mono } from "next/font/google";
import { R2_URL } from "@/lib/r2-image";
import { LogoIntro } from "@/components/LogoIntro";
import { MotionProvider } from "@/components/MotionProvider";
import { SiteSettingsProvider } from "@/components/SiteSettingsProvider";
import { getSiteSettings } from "@/lib/site-content";
import "./globals.css";

export const revalidate = 60;

const switzer = localFont({
  src: [
    {
      path: "../../public/sites/resido/fonts/switzer-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/sites/resido/fonts/switzer-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/sites/resido/fonts/switzer-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-switzer",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fragmentMono = Fragment_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-fragment-mono",
  display: "swap",
  preload: false, // only code in Markdown uses it
});

export const metadata: Metadata = {
  title: "Sayaro | Laboratory & Scientific Equipment",
  description:
    "Explore laboratory and scientific equipment from Sayaro — autoclaves, incubators, furnaces, fume hoods, laminar flow systems, and water baths for research, pharmaceutical, industrial, and educational laboratories.",
  icons: {
    icon: [
      { url: `${R2_URL}/brand/sayaro-icon-1798735626118.svg`, type: "image/svg+xml" },
    ],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning // LogoIntro sets data-intro before React loads
      className={`${switzer.variable} ${inter.variable} ${fragmentMono.variable} antialiased`}
    >
      <body>
        <LogoIntro />
        <SiteSettingsProvider value={await getSiteSettings()}>
          <MotionProvider>{children}</MotionProvider>
        </SiteSettingsProvider>
      </body>
    </html>
  );
}
