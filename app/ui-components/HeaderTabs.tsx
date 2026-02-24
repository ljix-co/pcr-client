"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslation } from "../i18n/TranslationProvider";

export function HeaderTabs() {
  const pathname = usePathname();
  const { locale, setLocale, t } = useTranslation();

  const tabs = [
    { href: "/", label: t("header_tabs.navigation.graphical_view") },
    { href: "/tabelar", label: t("header_tabs.navigation.tabular_view") },
  ];

  return (
    <header className="border-b border-slate-600/40 bg-gradient-to-b from-[#111820] to-[#0d131b] shadow-[0_6px_18px_rgba(0,0,0,0.45)]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <nav className="flex gap-3">
          {tabs.map((tab) => {
            const isActive = pathname === tab.href;

            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`rounded-md border px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "border-slate-400/50 bg-slate-500/20 text-white"
                    : "border-slate-700/70 bg-slate-900/40 text-slate-300 hover:border-slate-500/60 hover:text-white"
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">{t("header_tabs.language.label")}:</span>
          <button
            type="button"
            onClick={() => setLocale("sr")}
            className={`rounded-md border px-2 py-1 text-xs font-semibold ${
              locale === "sr"
                ? "border-slate-400/70 bg-slate-500/30 text-white"
                : "border-slate-700/70 bg-slate-900/40 text-slate-300 hover:text-white"
            }`}
          >
            {t("header_tabs.language.serbian")}
          </button>
          <button
            type="button"
            onClick={() => setLocale("en")}
            className={`rounded-md border px-2 py-1 text-xs font-semibold ${
              locale === "en"
                ? "border-slate-400/70 bg-slate-500/30 text-white"
                : "border-slate-700/70 bg-slate-900/40 text-slate-300 hover:text-white"
            }`}
          >
            {t("header_tabs.language.english")}
          </button>
        </div>
      </div>
    </header>
  );
}
