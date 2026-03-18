"use client";

import { useMemo, useState } from "react";
import { useTranslation } from "../i18n/TranslationProvider";
import { useProjectStore } from "../stores/projectStore";
import { TEAM_TYPE_VALUES, type TeamType } from "../types/pcrDomainTypes";

function formatDate(value: string, localeCode: string) {
  if (!value) {
    return "-";
  }

  const date = new Date(value);
  return date.toLocaleDateString(localeCode);
}

function getDurationDays(startDate: string, endDate: string) {
  if (!startDate || !endDate) {
    return null;
  }

  const start = new Date(startDate);
  const end = new Date(endDate);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end < start) {
    return null;
  }

  const dayMs = 1000 * 60 * 60 * 24;
  return Math.floor((end.getTime() - start.getTime()) / dayMs) + 1;
}

function toIsoDate(date: Date) {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getMonthLabel(date: Date, localeCode: string) {
  return date.toLocaleDateString(localeCode, {
    month: "long",
    year: "numeric",
  });
}

function getCalendarDays(viewDate: Date) {
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const leadingEmpty = (firstDay.getDay() + 6) % 7;
  const cells: Array<{ iso: string; day: number } | null> = [];

  for (let i = 0; i < leadingEmpty; i += 1) {
    cells.push(null);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(year, month, day);
    cells.push({ iso: toIsoDate(date), day });
  }

  while (cells.length % 7 !== 0) {
    cells.push(null);
  }

  return cells;
}

export function PlanningControls() {
  const { locale, t } = useTranslation();
  const selectedTeamTypes = useProjectStore((state) => state.selectedTeamTypes);
  const startDate = useProjectStore((state) => state.startDate);
  const endDate = useProjectStore((state) => state.endDate);
  const planningErrorKey = useProjectStore((state) => state.planningErrorKey);
  const isPlanningLoading = useProjectStore((state) => state.isPlanningLoading);
  const isPlanningSaving = useProjectStore((state) => state.isPlanningSaving);
  const toggleTeamType = useProjectStore((state) => state.toggleTeamType);
  const setDateRange = useProjectStore((state) => state.setDateRange);
  const saveDateRange = useProjectStore((state) => state.saveDateRange);

  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isTeamSelectorOpen, setIsTeamSelectorOpen] = useState(false);
  const [viewDate, setViewDate] = useState<Date>(() => {
    if (startDate) {
      return new Date(startDate);
    }
    return new Date();
  });

  const durationDays = useMemo(
    () => getDurationDays(startDate, endDate),
    [startDate, endDate],
  );
  const calendarDays = useMemo(() => getCalendarDays(viewDate), [viewDate]);
  const localeCode = locale === "sr" ? "sr-RS" : "en-US";
  const weekDays = [
    t("planning_controls.calendar.weekday_mon"),
    t("planning_controls.calendar.weekday_tue"),
    t("planning_controls.calendar.weekday_wed"),
    t("planning_controls.calendar.weekday_thu"),
    t("planning_controls.calendar.weekday_fri"),
    t("planning_controls.calendar.weekday_sat"),
    t("planning_controls.calendar.weekday_sun"),
  ];

  const onSelectDate = (clickedDate: string) => {
    if (!startDate || (startDate && endDate)) {
      setDateRange(clickedDate, "");
      void saveDateRange();
      return;
    }

    if (clickedDate < startDate) {
      setDateRange(clickedDate, startDate);
      void saveDateRange();
      return;
    }

    if (clickedDate === startDate) {
      setDateRange(clickedDate, "");
      void saveDateRange();
      return;
    }

    setDateRange(startDate, clickedDate);
    void saveDateRange();
  };

  const selectedLabel = selectedTeamTypes.length
    ? selectedTeamTypes
        .map((teamType) => t(`planning_controls.team_type.${teamType}`))
        .join(", ")
    : t("planning_controls.team_selection.none");

  return (
    <div className="space-y-4">
      <div className="relative">
        <label className="mb-2 block text-sm text-slate-300">
          {t("planning_controls.team_selection.label")}
        </label>
        <button
          type="button"
          disabled={isPlanningLoading || isPlanningSaving}
          onClick={() => setIsTeamSelectorOpen((prev) => !prev)}
          className="w-full rounded-md border border-slate-600/60 bg-[#1a2230] px-3 py-2 text-left text-sm text-slate-100 outline-none transition-colors focus:border-slate-400 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {selectedLabel}
        </button>

        {isTeamSelectorOpen && (
          <div className="absolute top-full left-0 z-40 mt-2 w-full rounded-lg border border-slate-500/40 bg-[#111820] p-3 shadow-xl">
            <div className="space-y-2">
              {TEAM_TYPE_VALUES.map((teamType) => {
                const isSelected = selectedTeamTypes.includes(teamType);
                return (
                  <label
                    key={teamType}
                    className="flex cursor-pointer items-center gap-2 text-sm text-slate-200"
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      disabled={isPlanningSaving}
                      onChange={() => void toggleTeamType(teamType as TeamType)}
                      className="h-4 w-4 rounded border-slate-500 bg-slate-900 text-cyan-500"
                    />
                    {t(`planning_controls.team_type.${teamType}`)}
                  </label>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="relative">
        <button
          type="button"
          onClick={() => setIsCalendarOpen((prev) => !prev)}
          className="w-full rounded-md border border-slate-500/50 bg-slate-700/35 px-4 py-2 text-sm font-medium text-slate-100 transition-colors hover:bg-slate-600/40"
        >
          {t("planning_controls.calendar.open")}
        </button>

        {isCalendarOpen && (
          <div className="absolute top-0 left-full z-40 ml-3 w-72 rounded-lg border border-slate-500/40 bg-[#111820] p-4 shadow-xl">
            <div className="mb-3 flex items-center justify-between">
              <button
                type="button"
                onClick={() =>
                  setViewDate(
                    (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1),
                  )
                }
                className="rounded-md border border-slate-600/60 px-2 py-1 text-xs text-slate-200 hover:bg-slate-700/30"
              >
                {"<"}
              </button>
              <p className="text-sm font-semibold text-slate-100 capitalize">
                {getMonthLabel(viewDate, localeCode)}
              </p>
              <button
                type="button"
                onClick={() =>
                  setViewDate(
                    (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1),
                  )
                }
                className="rounded-md border border-slate-600/60 px-2 py-1 text-xs text-slate-200 hover:bg-slate-700/30"
              >
                {">"}
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1">
              {weekDays.map((day) => (
                <div
                  key={day}
                  className="pb-1 text-center text-[11px] font-medium text-slate-400"
                >
                  {day}
                </div>
              ))}
              {calendarDays.map((cell, index) => {
                if (!cell) {
                  return <div key={`empty-${index}`} className="h-9" />;
                }

                const isStart = cell.iso === startDate;
                const isEnd = cell.iso === endDate;
                const isInRange =
                  !!startDate &&
                  !!endDate &&
                  cell.iso >= startDate &&
                  cell.iso <= endDate;

                return (
                  <button
                    key={cell.iso}
                    type="button"
                    onClick={() => onSelectDate(cell.iso)}
                    className={`h-9 rounded-md text-center transition-colors ${
                      isStart || isEnd
                        ? "bg-cyan-500 text-base font-semibold text-slate-950"
                        : isInRange
                          ? "bg-cyan-700/40 text-slate-100"
                          : "text-sm text-slate-200 hover:bg-slate-700/35"
                    }`}
                  >
                    {cell.day}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-3 rounded-md border border-slate-600/30 bg-slate-900/30 px-3 py-2 text-xs text-slate-300">
          <p>
            {t("planning_controls.duration.label")}: {formatDate(startDate, localeCode)} -{" "}
            {formatDate(endDate, localeCode)}
          </p>
          <p className="mt-1">
            {t("planning_controls.duration.days")}: {durationDays === null ? "-" : durationDays}
          </p>
        </div>
      </div>

      {planningErrorKey && (
        <p className="text-sm text-rose-300">{t(planningErrorKey)}</p>
      )}
    </div>
  );
}
