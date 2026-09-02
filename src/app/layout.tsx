import type { Metadata } from "next";
import "./globals.css";
import { I18nProvider } from "@/lib/i18n/context";
import { AuthProvider } from "@/lib/auth/AuthContext";
import { OvalNavbar } from "@/components/navigation/OvalNavbar";
import { LanguageModal } from "@/components/navigation/LanguageModal";
import { OfflineBanner } from "@/components/common/OfflineBanner";
import { ErrorBoundary } from "@/components/common/ErrorBoundary";
import { ThreeBackground } from "@/components/canvas/ThreeBackground";

export const metadata: Metadata = {
  title: "CensusSaathi | National Census & Community Voice Companion",
  description:
    "An accessible, secure, multilingual companion for national demographic participation, guided census answering, and civic community problem reporting.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#070A12] text-slate-100 min-h-screen flex flex-col selection:bg-blue-600 selection:text-white relative">
        <I18nProvider>
          <AuthProvider>
            <ErrorBoundary>
              {/* Cinematic 3D Atmospheric Background */}
              <ThreeBackground />

              {/* Animated Floating Oval Navigation */}
              <OvalNavbar />

              {/* Language Selection Dialog */}
              <LanguageModal />

              {/* Main Application Viewport */}
              <main className="flex-1 pt-24 pb-20 md:pb-12 px-4 max-w-6xl mx-auto w-full">
                {children}
              </main>

              {/* Floating Offline & Sync Notification Banner */}
              <OfflineBanner />

              {/* Accessible Footer */}
              <footer className="border-t border-slate-800/80 py-8 px-4 text-center text-xs text-slate-500 max-w-6xl mx-auto w-full">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-300">CensusSaathi (जनगणना साथी)</span>
                    <span>&bull;</span>
                    <span>Civic Innovation Prototype 2026</span>
                  </div>
                  <div className="flex items-center gap-4 text-slate-400">
                    <span>Privacy-First</span>
                    <span>&bull;</span>
                    <span>Low-Network Ready</span>
                    <span>&bull;</span>
                    <span>Multilingual Accessible</span>
                  </div>
                </div>
              </footer>
            </ErrorBoundary>
          </AuthProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
