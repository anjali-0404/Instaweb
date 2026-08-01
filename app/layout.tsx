import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "OmniSync CRM — One Platform. Every Business Operation.",
  description: "All-in-one 360° business management CRM combining Lead Management, automated HRMS, and smart invoicing across 12+ real-time lead connectors.",
  keywords: ["CRM", "Lead Management", "HRMS", "Invoicing", "IndiaMART CRM", "Housing.com Integration", "WhatsApp CRM"],
  openGraph: {
    title: "OmniSync CRM — One Platform. Every Business Operation.",
    description: "All-in-one 360° enterprise CRM platform.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${plusJakarta.variable}`}>
      <body className="bg-background text-slate-100 antialiased font-sans selection:bg-primary selection:text-white">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
