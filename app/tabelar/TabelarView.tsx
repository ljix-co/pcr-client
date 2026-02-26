"use client";
import { useMemo, useState } from "react";
import { useTranslation } from "../i18n/TranslationProvider";
import { PlanningControls } from "../root/PlanningControls";
import { usePlanning } from "../root/PlanningContext";
import tableDummyData from "../tableDummyData";
import { TableHeader } from "./ui-components/TableHeader";
import { TableRows } from "./ui-components/TableRows";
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
  const teams = useMemo(() => tableDummyData.teams.slice(0, teamCount), [teamCount]);
  const templateDays = teams[0]?.days ?? [];

    // reducer logic --> should depend on table type and enum values specific for a table
  const rowsData = teams.flatMap(team => {
    const teamActivities = [
    ...team.activityTypes,
    'totalMaterialQuantity',
    'requiredEmployees',
    'dailyUtilization'
  ]
    return [{
    id: team.id,
    rowData: [
      {
        label: t(`tabelar_view.table_row.${snakeCase(team.type)}`),
        rowSpan: team.activityTypes.length,
        colSpan: 1,
      },
      {
        label: '',
        rowSpan: 1,
        colSpan: 1
      },
      ...team.days.flatMap(day => ([
        {
          label: t(`tabelar_view.team_short_name.${snakeCase(team.type)}`) + `, d${day.id.toString().split('-')[1]}`,
          rowSpan: 1,
          colSpan: 1
        },
        {
          label: `D${day.id.toString().split('-')[1]} [h]`,
          rowSpan: 1,
          colSpan: 1
        }
    ])),
    {
      label: t('tabelar_view.table_row.quantity'),
      rowSpan: 1,
      colSpan: 1
    },
    {
      label: t('tabelar_view.table_row.norma'),
      rowSpan: 1,
      colSpan: 1
    },
    {
      label: t('tabelar_view.table_row.total'),
      rowSpan: 1,
      colSpan: 1
    },
    {
      label: t('tabelar_view.table_row.hours_per_day'),
      rowSpan: 1,
      colSpan: 1
    },
    {
      label: t('tabelar_view.table_row.number_of_employees'),
      rowSpan: 1,
      colSpan: 1
    },
    {
      label: t('tabelar_view.table_row.total_work_hours'),
      rowSpan: 1,
      colSpan: 1
    },
    ],
  }, 
   ...teamActivities.map((activityType, index) => ({
    id: team.id,
    rowData: [
      {
      label: t(`tabelar_view.table_row.${snakeCase(activityType)}`),
      rowSpan: 1,
      colSpan: 1
    },
     ...team.days.flatMap(day => {
      const activity = day.activities.find(activity => activity.type === activityType)
      return [
        {
          label:`${activity?.quantity} ${activity?.unit}`,
          rowSpan: 1,
          colSpan: 1
        },
        {...(index === 0 && {
          // todo separate into to cells, different styles
          label: `${day.planedNormaHours} | ${day.actualNormaHours}`,
          rowSpan: 1,
          colSpan: teamActivities.length
        })}
    ]
     }),
    ]
  }))
]
})
 // const columnOrganisation = 
  const rowsTest =  teams.flatMap((team) => {
        const requiredForTeam = tableDummyData.requiredForCycle.find((entry) => entry.teamId === team.id);

        return team.activityTypes.map((activityType, activityIndex) => ({
          id: `${team.id}-${activityType}`,
          teamLabel: team.type,
          activityLabel: t(`tabelar_view.table_row.${snakeCase(activityType)}`),
          teamRowSpan: activityIndex === 0 ? team.activityTypes.length : undefined,
          dayCells: team.days.map((day) => {
            const activity = day.activities.find((dayActivity) => dayActivity.type === activityType);
            return {
              quantity: activity ? String(activity.quantity) : "-",
              unit: activity?.unit ?? "-",
            };
          }),
          quantity: requiredForTeam ? `${requiredForTeam.quantity.amount} ${requiredForTeam.quantity.unit}` : "-",
          norm: requiredForTeam ? `${requiredForTeam.norma.amount} ${requiredForTeam.norma.unit}` : "-",
          total: requiredForTeam ? `${requiredForTeam.totalWorkHours}` : "-",
          hoursPerDay: `${team.workHoursPerDay}`,
          count: `${team.numberOfEmployees}`,
          totalLower: `${team.acceptedWorkHours}`,
        }));
  });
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
            ? rowsData.length + 2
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
                <TableRows rowsData={rowsData}/>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
