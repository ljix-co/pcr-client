"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useTranslation } from "../i18n/TranslationProvider";
import { useProjectStore } from "../stores/projectStore";

export function HeaderTabs() {
  const pathname = usePathname();
  const { locale, setLocale, t } = useTranslation();
  const projects = useProjectStore((state) => state.projects);
  const selectedProjectId = useProjectStore((state) => state.selectedProjectId);
  const [isProjectMenuOpen, setIsProjectMenuOpen] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement | null>(null);
  const selectedProject = projects.find((project) => project.id === selectedProjectId);

  const tabs = selectedProjectId
    ? [
        {
          href: `/projects/${selectedProjectId}/graphical-view`,
          label: t("header_tabs.navigation.graphical_view"),
        },
        {
          href: `/projects/${selectedProjectId}/tabelar-view`,
          label: t("header_tabs.navigation.tabular_view"),
        },
      ]
    : [];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!menuContainerRef.current) {
        return;
      }

      if (!menuContainerRef.current.contains(event.target as Node)) {
        setIsProjectMenuOpen(false);
      }
    };

    window.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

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
        <div className="relative flex items-center gap-2" ref={menuContainerRef}>
          <button
            type="button"
            onClick={() => setIsProjectMenuOpen((prev) => !prev)}
            className="rounded-md border border-slate-700/70 bg-slate-900/40 p-2 text-slate-300 transition-colors hover:border-slate-500/60 hover:text-white"
            aria-label={t("header_tabs.project_selector.open_aria_label")}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="h-4 w-4"
            >
              <path
                d="M7 3h7l5 5v13H7V3Zm7 0v5h5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          {isProjectMenuOpen && (
            <div className="absolute right-0 top-12 z-50 min-w-56 rounded-lg border border-slate-600/50 bg-[#131d29] p-3 shadow-xl">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                {t("header_tabs.project_selector.panel_title")}
              </p>
              {selectedProjectId && (
                <p className="mt-2 text-sm text-slate-200">
                  {t("header_tabs.project_selector.selected_prefix")}{" "}
                  {selectedProject?.name ?? selectedProjectId}
                </p>
              )}
              <Link
                href="/"
                onClick={() => setIsProjectMenuOpen(false)}
                className="mt-3 inline-flex w-full rounded-md border border-slate-500/50 bg-slate-700/40 px-3 py-2 text-sm font-medium text-slate-100 transition-colors hover:bg-slate-600/40"
              >
                {t("header_tabs.project_selector.open_projects_route")}
              </Link>
            </div>
          )}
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
