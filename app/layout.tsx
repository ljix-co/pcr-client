import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { HeaderTabs } from "./ui-components/HeaderTabs";
import { PlanningProvider } from "./root/PlanningContext";
import { TranslationProvider } from "./i18n/TranslationProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PCR Client",
  description: "PCR and construction workflow client",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-[#171d27] text-slate-100 antialiased`}
      >
        <TranslationProvider>
          <PlanningProvider>
            <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#2b3848_0%,_#171d27_45%,_#11151d_100%)]">
              <HeaderTabs />
              <main className="px-6 py-6">{children}</main>
            </div>
          </PlanningProvider>
        </TranslationProvider>
      </body>
    </html>
  );
}
