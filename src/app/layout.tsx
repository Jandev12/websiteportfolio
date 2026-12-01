import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair-display",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Johnly Avelino Casuyon | Software Developer Portfolio",
  description:
    "Portfolio of Johnly Avelino Casuyon (@Jandev12), software developer based in Binalbagan, Negros Occidental, Philippines. Projects, certifications, resume, and contact.",
  authors: [{ name: "Johnly Avelino Casuyon" }],
  openGraph: {
    title: "Johnly Avelino Casuyon | Software Developer Portfolio",
    description:
      "Explore projects, certifications, resume, and contact details for Johnly Avelino Casuyon.",
    type: "website",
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
      className={`${playfairDisplay.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen bg-cream font-sans text-espresso antialiased selection:bg-terracotta/20 selection:text-espresso">
        <div aria-hidden="true" className="paper-grain" />
        {children}
      </body>
    </html>
  );
}
