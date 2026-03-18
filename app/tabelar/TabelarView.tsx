"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { snakeCase } from "change-case";
import { useTranslation } from "../i18n/TranslationProvider";
import { PlanningControls } from "../root/PlanningControls";
import { useProjectStore } from "../stores/projectStore";
import type { TableHeaderColumn, TableRowData, TableSubHeaderColumn } from "../types/tableTypes";
import { TableHeader } from "./ui-components/TableHeader";
import { TableRows } from "./ui-components/TableRows";
import { TableSubHeader } from "./ui-components/TableSubHeader";

function getDurationDays(startDate: string, endDate: string) {
  if (!startDate || !endDate) {
    return 0;
  }

  const start = new Date(startDate);
  const end = new Date(endDate);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end < start) {
    return 0;
  }

  const dayMs = 1000 * 60 * 60 * 24;
  return Math.floor((end.getTime() - start.getTime()) / dayMs) + 1;
}

export function TabelarView() {
  const router = useRouter();
  const params = useParams<{ projectId?: string }>();
  const projectIdFromRoute = params?.projectId;
  const { t } = useTranslation();
  const [isSidePanelOpen, setIsSidePanelOpen] = useState(true);
  const selectedProjectId = useProjectStore((state) => state.selectedProjectId);
  const projects = useProjectStore((state) => state.projects);
  const teams = useProjectStore((state) => state.teams);
  const startDate = useProjectStore((state) => state.startDate);
  const endDate = useProjectStore((state) => state.endDate);

  const selectedProject = projects.find((project) => project.id === selectedProjectId);
  const selectedDayCount = useMemo(
    () => getDurationDays(startDate, endDate),
    [startDate, endDate],
  );
  const dayColumns = useMemo(
    () => Array.from({ length: selectedDayCount }, (_, index) => index + 1),
    [selectedDayCount],
  );

  useEffect(() => {
    if (!selectedProjectId && !projectIdFromRoute) {
      router.replace("/");
    }
  }, [projectIdFromRoute, router, selectedProjectId]);

  if (!selectedProjectId) {
    return null;
  }

  const headerData: TableHeaderColumn[] = [
    "constructionCrew",
    "cycle",
    "days",
    "actualAverageDailyUtilizations",
    "requiredForCycle",
    "numberOfDays",
    "acceptedWorkHours",
    "shiftHours",
  ].map((key) => ({
    colSpan:
      key === "days"
        ? Math.max(dayColumns.length, 1) * 2
        : key === "cycle"
          ? 2
          : key === "requiredForCycle"
            ? 3
            : 1,
    rowSpan:
      key === "actualAverageDailyUtilizations"
        ? 3
        : key === "requiredForCycle" || key === "acceptedWorkHours"
          ? 2
          : key === "constructionCrew"
            ? Math.max(teams.length, 1) + 2
            : 1,
    name: key,
    shouldRotateTextLeft: key === "constructionCrew",
  }));

  const subHeaderData: TableSubHeaderColumn[] = [
    "teams",
    "activities",
    ...dayColumns.map((day) => `day-${day}`),
    dayColumns.length || 0,
    "shiftHours",
  ].map((key) => ({
    colSpan: key.toString().includes("day-") ? 2 : 1,
    rowSpan: 1,
    name:
      typeof key === "number"
        ? key.toString()
        : key.includes("day-")
          ? `D${key.split("-")[1]}`
          : key === "shiftHours"
            ? `${selectedProject?.shiftHours ?? "-"}`
            : t(`tabular_view.sub_header.${snakeCase(key)}`),
    shouldRotateTextLeft: false,
  }));

  const rowsData: TableRowData[] =
    teams.length > 0
      ? teams.map((team) => ({
          id: team.id,
          rowData: [
            {
              label: t(`tabelar_view.table_row.${snakeCase(team.type)}`),
              rowSpan: 1,
              colSpan: 1,
            },
            {
              label: (Array.isArray(team.activityTypes) ? team.activityTypes : [])
                .map((activityType) => t(`tabelar_view.table_row.${snakeCase(activityType)}`))
                .join(", "),
              rowSpan: 1,
              colSpan: 1,
            },
            ...dayColumns.flatMap((day) => [
              {
                label: `${t(`tabelar_view.team_short_name.${snakeCase(team.type)}`)}, d${day}`,
                rowSpan: 1,
                colSpan: 1,
              },
              {
                label: "-",
                rowSpan: 1,
                colSpan: 1,
              },
            ]),
            {
              label: `${team.actualAverageDailyUtilizations}`,
              rowSpan: 1,
              colSpan: 1,
            },
            {
              label: "-",
              rowSpan: 1,
              colSpan: 1,
            },
            {
              label: "-",
              rowSpan: 1,
              colSpan: 1,
            },
            {
              label: `${team.totalWorkHours}`,
              rowSpan: 1,
              colSpan: 1,
            },
            {
              label: `${selectedDayCount || "-"}`,
              rowSpan: 1,
              colSpan: 1,
            },
            {
              label: `${team.acceptedWorkHours}`,
              rowSpan: 1,
              colSpan: 1,
            },
            {
              label: `${selectedProject?.shiftHours ?? "-"}`,
              rowSpan: 1,
              colSpan: 1,
            },
          ],
        }))
      : [
          {
            id: "empty",
            rowData: [
              {
                label: t("tabular_view.empty_state"),
                rowSpan: 1,
                colSpan: Math.max(10, dayColumns.length * 2 + 8),
              },
            ],
          },
        ];

  return (
    <div className="mx-auto flex max-w-7xl gap-5">
      <div className="relative">
        <aside
          className={`rounded-xl border bg-gradient-to-b from-[#111820] to-[#0d131b] shadow-[0_10px_25px_rgba(0,0,0,0.4)] transition-all duration-300 ${
            isSidePanelOpen ? "w-80 border-slate-600/40 p-5" : "w-0 border-transparent p-0"
          }`}
        >
          {isSidePanelOpen && (
            <div className="min-w-64 space-y-4">
              <h2 className="text-base font-semibold text-slate-100">
                {t("tabular_view.panel.planning_parameters")}
              </h2>
              <PlanningControls />
            </div>
          )}
        </aside>

        <button
          type="button"
          onClick={() => setIsSidePanelOpen((prev) => !prev)}
          className="absolute top-4 -right-4 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-slate-500/50 bg-[#182332] text-slate-100 shadow-md hover:bg-[#223042]"
          aria-label={
            isSidePanelOpen
              ? t("tabular_view.panel.hide_aria_label")
              : t("tabular_view.panel.show_aria_label")
          }
        >
          {isSidePanelOpen ? "<" : ">"}
        </button>
      </div>

      <div className="min-w-0 flex-1 space-y-4">
        <h1 className="text-xl font-semibold text-slate-100">{t("tabular_view.title.label")}</h1>
        <div className="overflow-hidden rounded-xl border border-slate-600/40 bg-gradient-to-b from-[#111820] to-[#0d131b] shadow-[0_10px_25px_rgba(0,0,0,0.4)]">
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-sm text-slate-200">
              <tbody>
                <TableHeader headerData={headerData} />
                <TableSubHeader subHeaderData={subHeaderData} />
                <TableRows rowsData={rowsData} />
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
