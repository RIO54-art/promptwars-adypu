"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n/context";
import { useAuth } from "@/lib/auth/AuthContext";
import {
  Globe,
  Wifi,
  WifiOff,
  Home,
  BookOpen,
  FileSpreadsheet,
  Megaphone,
  BarChart3,
  User,
  LogOut,
  Menu,
  X,
} from "lucide-react";

export function OvalNavbar() {
  const pathname = usePathname();
  const { t, language, openLanguageModal } = useI18n();
  const { user, isAuthenticated, logout } = useAuth();
  const [isOnline, setIsOnline] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setIsOnline(typeof navigator !== "undefined" ? navigator.onLine : true);

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  const navLinks = [
    { href: "/", label: t("nav.home", "Home"), icon: Home },
    { href: "/understand", label: t("nav.understand", "Understand"), icon: BookOpen },
    { href: "/census", label: t("nav.census", "Guided Census"), icon: FileSpreadsheet },
    { href: "/community-voice", label: t("nav.communityVoice", "Community Voice"), icon: Megaphone },
    { href: "/community-voice/pulse", label: t("nav.communityPulse", "Community Pulse"), icon: BarChart3 },
  ];

  const getLanguageLabel = () => {
    if (language === "hi") return "हिन्दी";
    if (language === "mr") return "मराठी";
    return "English";
  };

  return (
    <>
      {/* Desktop Floating Oval Bar */}
      <header className="fixed top-4 inset-x-0 z-40 flex justify-center px-4 pointer-events-none">
        <nav
          className="pointer-events-auto flex items-center justify-between gap-2 md:gap-4 px-4 py-2.5 max-w-5xl w-full bg-slate-900/85 backdrop-blur-xl border border-slate-700/60 rounded-full shadow-2xl shadow-slate-950/60 transition-all duration-300"
          role="navigation"
          aria-label="Main Navigation"
        >
          {/* Brand Logo & Name */}
          <Link
            href="/"
            className="flex items-center gap-2.5 px-2 py-1 rounded-full group focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 via-teal-500 to-amber-500 p-0.5 shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center">
                <span className="text-xs font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">
                  CS
                </span>
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-bold tracking-tight text-white group-hover:text-blue-400 transition-colors">
                  {t("app.name", "CensusSaathi")}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              </div>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-1 bg-slate-950/60 p-1 rounded-full border border-slate-800/80">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all duration-300 ${
                    isActive
                      ? "text-white bg-gradient-to-r from-blue-600/90 to-teal-600/90 shadow-md shadow-blue-500/25 border border-blue-400/40"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? "text-white" : "text-slate-400"}`} />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right Controls (Language & Network & Auth) */}
          <div className="flex items-center gap-2">
            {/* Network Status Pill */}
            <div
              className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium border ${
                isOnline
                  ? "bg-emerald-950/40 text-emerald-400 border-emerald-500/30"
                  : "bg-amber-950/40 text-amber-400 border-amber-500/30 animate-pulse"
              }`}
              title={isOnline ? "Connected to network" : "Working in Offline Mode"}
            >
              {isOnline ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
              <span className="hidden sm:inline">
                {isOnline ? t("nav.onlineStatus", "Online") : t("nav.offlineStatus", "Offline")}
              </span>
            </div>

            {/* Language Switcher Trigger */}
            <button
              onClick={openLanguageModal}
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700/80 border border-slate-700 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label={`Change language, currently set to ${getLanguageLabel()}`}
            >
              <Globe className="w-3.5 h-3.5 text-blue-400" />
              <span className="font-semibold">{getLanguageLabel()}</span>
            </button>

            {/* Auth / User Profile / Logout */}
            {isAuthenticated ? (
              <div className="flex items-center gap-1.5">
                <div
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-teal-300 bg-teal-950/40 border border-teal-500/30 rounded-full"
                  title={`Logged in as ${user?.fullName}`}
                >
                  <User className="w-3.5 h-3.5 text-teal-400" />
                  <span className="hidden sm:inline max-w-[100px] truncate">{user?.fullName || "Citizen"}</span>
                </div>

                <button
                  type="button"
                  onClick={logout}
                  className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-rose-300 bg-rose-950/40 hover:bg-rose-900/60 border border-rose-500/30 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-rose-500"
                  title={t("nav.logout", "Logout")}
                  aria-label={t("nav.logout", "Logout")}
                >
                  <LogOut className="w-3.5 h-3.5 text-rose-400" />
                  <span className="hidden sm:inline">{t("nav.logout", "Logout")}</span>
                </button>
              </div>
            ) : (
              <Link
                href="/auth/login"
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-500 hover:to-teal-400 rounded-full transition-all shadow-md shadow-blue-900/30 focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <User className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t("nav.login", "Sign In")}</span>
              </Link>
            )}

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 text-slate-400 hover:text-white rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Slide-down Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-4 top-20 z-30 p-4 bg-slate-900/95 backdrop-blur-xl border border-slate-700 rounded-2xl shadow-2xl md:hidden animate-fadeIn">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 p-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-blue-600/20 text-blue-400 border border-blue-500/30"
                      : "text-slate-300 hover:bg-slate-800"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation Bar (Floating pill) */}
      <nav
        className="fixed bottom-3 inset-x-4 z-40 md:hidden flex items-center justify-around py-2.5 px-3 bg-slate-900/90 backdrop-blur-lg border border-slate-700/80 rounded-full shadow-2xl text-slate-300"
        role="navigation"
        aria-label="Mobile Navigation"
      >
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex flex-col items-center justify-center p-2 rounded-full min-w-[48px] min-h-[48px] transition-colors ${
                isActive ? "text-blue-400 font-bold scale-110" : "hover:text-white"
              }`}
              aria-label={link.label}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] mt-0.5 max-w-[60px] truncate">{link.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
