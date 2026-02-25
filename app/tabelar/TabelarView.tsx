"use client";
import { useMemo, useState } from "react";
import { useTranslation } from "../i18n/TranslationProvider";
import { PlanningControls } from "../root/PlanningControls";
import { usePlanning } from "../root/PlanningContext";
import tableDummyData from "../tableDummyData";
import { TableHeader } from "./ui-components/TableHeader";
import { TableSubHeader } from "./ui-components/TableSubHeader";
import { snakeCase } from "change-case";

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
  const { t } = useTranslation();
  const [isSidePanelOpen, setIsSidePanelOpen] = useState(true);
  const { teamCount, startDate, endDate } = usePlanning();

  const selectedDayCount = useMemo(
    () => getDurationDays(startDate, endDate),
    [startDate, endDate],
  );
  const templateDays = tableDummyData.teams[0]?.days ?? [];
  const teamRows = useMemo(
    () => Array.from({ length: teamCount }, (_, i) => i + 1),
    [teamCount],
  );

  // reducer logic --> should depend on table type and enum values specific for a table
  const headerData = [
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
        ? templateDays.length * 2
        : key === "cycle"
          ? 2
          : key === "requiredForCycle"
            ? 3
            : 1,
    rowSpan:
      key === "actualAverageDailyUtilizations"
        ? 4
        : key === "requiredForCycle"
          ? 2
          : key === "constructionCrew"
            ? teamRows.length + 2
            : 1,
    name: key,
    shouldRotateTextLeft: key === "constructionCrew",
  }));

  const subHeaderData = [
    "teams",
    "activities",
    ...templateDays.map((day) => day.id),
    templateDays.length,
  ].map(key => ({
      colSpan: key.toString().includes('day') ? 2 : 1,
      rowSpan: 1,
      name: typeof key === 'number' 
        ? key.toString() 
        : key.includes('day')
        ? `D${key.split('-')[1]}`
        : t(`tabular_view.sub_header.${snakeCase(key)}`),
      shouldRotateTextLeft: false
    }));

    const rowsData = tableDummyData.teams.map(team => ({
      [team.id]: {
        activities: team.activityTypes.map((activity) => ({
          [activity]: team.days.map(day => ({
            [day.id]: day.activities.find(dayActivity => dayActivity.type === activity)
          }))
        }))
      }
    }))
  // end reducer logic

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
                <TableSubHeader subHeaderData={subHeaderData}/>
               {teamRows.map((row, index) => (
                  <tr key={row} className="hover:bg-slate-700/20">
                    <td className="border-b border-r border-slate-700/30 px-3 py-2">
                      {t("tabular_view.table.team_label")} {row}
                    </td>
                    <td className="border-b border-r border-slate-700/30 px-3 py-2">-</td>
                    {templateDays.flatMap((day) => [
                      <td
                        key={`${row}-${day.id.toString().split('-')[1]}-team`}
                        className="border-b border-r border-slate-700/30 px-3 py-2 text-center"
                      >
                        {`${t("tabular_view.table.team_label")} ${row}, ${day.id.toString().split('-')[1]}`}
                      </td>,
                      <td
                        key={`${row}-${day.id.toString().split('-')[1]}-hours`}
                        className="border-b border-r border-slate-700/30 px-3 py-2 text-center"
                      >
                        {`${day.id.toString().split('-')[1]} [h]`}
                      </td>,
                    ])}
                    {index === 0 && (
                      <>
                        <td className="border-b border-r border-slate-600/40 px-3 py-2 text-center font-medium">
                          {t("tabular_view.table.quantity")}
                        </td>
                        <td className="border-b border-r border-slate-600/40 px-3 py-2 text-center font-medium">
                          {t("tabular_view.table.norm")}
                        </td>
                        <td className="border-b border-r border-slate-600/40 px-3 py-2 text-center font-medium">
                          {t("tabular_view.table.total")}
                        </td>
                        <td className="border-b border-r border-slate-700/30 px-3 py-2 text-center">
                          {t("tabular_view.table.hours_per_day")}
                        </td>
                        <td className="border-b border-r border-slate-700/30 px-3 py-2 text-center">
                          {t("tabular_view.table.count")}
                        </td>
                        <td className="border-b border-r border-slate-700/30 px-3 py-2 text-center">
                          {t("tabular_view.table.total_lower")}
                        </td>
                      </>
                    )}
                    {index === 1 && (
                      <>
                        <td className="border-b border-r border-slate-600/40 px-3 py-2 text-center font-medium">
                          [kg]
                        </td>
                        <td className="border-b border-r border-slate-600/40 px-3 py-2 text-center font-medium">
                          [kg/h]
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
