import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, JetBrains_Mono, Libre_Caslon_Text, Work_Sans } from "next/font/google";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "../constants/site";
import "./globals.css";

const serif = Libre_Caslon_Text({ subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const sans = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-sans", display: "swap" });
const label = Work_Sans({ subsets: ["latin"], weight: ["600"], variable: "--font-label", display: "swap" });
const code = JetBrains_Mono({ subsets: ["latin"], weight: ["400"], variable: "--font-code", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "Mohamed Ali Hamroun",
    "mohamedx2",
    "full-stack developer",
    "systems engineer",
    "software engineer Tunisia",
    "Sousse",
    "Baraqex",
    "TypeScript",
    "Go",
    "Python",
    "React",
    "Next.js",
    "machine learning",
    "framework engineering",
    "open source",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon.ico", sizes: "any" }],
    apple: "/logo.png",
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "/",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    firstName: "Mohamed Ali",
    lastName: "Hamroun",
    username: "mohamedx2",
    images: [{ url: "/social-card.jpg", width: 1200, height: 630, alt: "Mohamed Ali Hamroun — Full-Stack Developer & Systems Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/social-card.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f9f9f9",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${label.variable} ${code.variable}`}>
      <body className="overflow-x-hidden bg-background font-body-md text-on-background antialiased">
        <a
          href="#main"
          className="sr-only z-50 bg-primary px-4 py-2 font-label-caps text-label-caps text-on-primary focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
