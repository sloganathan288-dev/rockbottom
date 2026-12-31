import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Preloader from "@/components/layout/Preloader";
import CursorEffect from "@/components/ui/CursorEffect";
import { SITE } from "@/data/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.baseUrl),
  title: {
    default: `${SITE.name} — Digital Creative Agency`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "digital agency India",
    "freelance web development",
    "website development",
    "e-commerce development",
    "social media management",
    "AI content creation",
    "SEO services India",
    "ROCK BOTTOM",
  ],
  openGraph: {
    title: `${SITE.name} — Digital Creative Agency`,
    description: SITE.description,
    siteName: SITE.name,
    locale: "en_IN",
    type: "website",
    // TODO(pending): add absolute URL once a domain is configured.
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Digital Creative Agency`,
    description: SITE.description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-cloud text-charcoal antialiased">
        <Preloader />
        <CursorEffect />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
