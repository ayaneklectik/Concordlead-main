import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SiteLoader } from "@/components/ui/SiteLoader";
import { siteConfig } from "@/lib/constants";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} | B2B Call Center & Appointment Setting`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "call center",
    "appointment setting",
    "outbound calling",
    "solar leads",
    "roofing leads",
    "real estate leads",
    "B2B",
  ],
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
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
      data-theme="dark"
      className="h-full antialiased scroll-smooth"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "try { var theme = localStorage.getItem('theme-preference'); document.documentElement.setAttribute('data-theme', theme === 'light' ? 'light' : 'dark'); } catch (error) { document.documentElement.setAttribute('data-theme', 'dark'); }",
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-navy">
        <SiteLoader />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
