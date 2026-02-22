"use client";
import { useMemo, useState } from "react";
import { PlanningControls } from "./planning-controls";
import { usePlanning } from "./planning-context";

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
  const [isSidePanelOpen, setIsSidePanelOpen] = useState(true);
  const { teamCount, startDate, endDate } = usePlanning();

  const selectedDayCount = useMemo(
    () => getDurationDays(startDate, endDate),
    [startDate, endDate],
  );
  const dayCount = selectedDayCount > 0 ? selectedDayCount : 1;
  const selectedDaysLabel = selectedDayCount > 0 ? String(selectedDayCount) : "-";
  const dayHeaders = useMemo(
    () => Array.from({ length: dayCount }, (_, i) => `D${i + 1}`),
    [dayCount],
  );
  const teamRows = useMemo(
    () => Array.from({ length: teamCount }, (_, i) => i + 1),
    [teamCount],
  );

  return (
    <div className="mx-auto flex max-w-7xl gap-5">
      <div className="relative">
        <aside
          className={`rounded-xl border bg-gradient-to-b from-[#111820] to-[#0d131b] shadow-[0_10px_25px_rgba(0,0,0,0.4)] transition-all duration-300 ${
            isSidePanelOpen
              ? "w-80 border-slate-600/40 p-5"
              : "w-0 border-transparent p-0"
          }`}
        >
          {isSidePanelOpen && (
            <div className="min-w-64 space-y-4">
              <h2 className="text-base font-semibold text-slate-100">
                Parametri planiranja
              </h2>
              <PlanningControls />
            </div>
          )}
        </aside>

        <button
          type="button"
          onClick={() => setIsSidePanelOpen((prev) => !prev)}
          className="absolute top-4 -right-4 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-slate-500/50 bg-[#182332] text-slate-100 shadow-md hover:bg-[#223042]"
          aria-label={isSidePanelOpen ? "Sakrij panel" : "Prikazi panel"}
        >
          {isSidePanelOpen ? "←" : "→"}
        </button>
      </div>

      <div className="min-w-0 flex-1 space-y-4">
        <h1 className="text-xl font-semibold text-slate-100">Tabelar View</h1>
        <div className="overflow-hidden rounded-xl border border-slate-600/40 bg-gradient-to-b from-[#111820] to-[#0d131b] shadow-[0_10px_25px_rgba(0,0,0,0.4)]">
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-sm text-slate-200">
              <tbody>
                <tr className="bg-slate-900/50">
                  <td
                    rowSpan={teamRows.length + 2}
                    className="border-r border-b border-slate-600/40 px-2 text-center align-middle"
                  >
                    <span className="[writing-mode:vertical-rl] rotate-180 text-xs font-semibold tracking-wider text-slate-100 uppercase">
                      Radna brigada za konstrukciju
                    </span>
                  </td>
                  <td
                    colSpan={2}
                    className="border-b border-r border-slate-600/40 px-3 py-3 text-center font-semibold"
                  >
                    Ciklus
                  </td>
                  <td
                    colSpan={dayCount * 2}
                    className="border-b border-r border-slate-600/40 px-3 py-3 text-center font-semibold"
                  >
                    Dani
                  </td>
                  <td
                    rowSpan={4}
                    className="w-44 border-b border-r border-slate-600/40 px-3 py-3 text-center align-middle text-[13px] font-semibold"
                  >
                    Ostvaren prosecni koeficijent uposlenosti po danima
                  </td>
                  <td
                    colSpan={3}
                    rowSpan={2}
                    className="border-b border-r border-slate-600/40 px-3 py-3 text-center font-semibold"
                  >
                    Potrebno za ciklus
                  </td>
                  <td className="border-b border-r border-slate-600/40 px-3 py-3 text-center font-semibold">
                    Broj dana
                  </td>
                  <td
                    rowSpan={2}
                    className="border-b border-r border-slate-600/40 px-3 py-3 text-center font-semibold"
                  >
                    Usvojeni sati
                  </td>
                  <td className="border-b border-slate-600/40 px-3 py-3 text-center font-semibold">
                    Smena [h]
                  </td>
                </tr>

                <tr className="bg-slate-900/35">
                  <td className="border-b border-r border-slate-600/40 px-3 py-2 text-center font-medium">
                    Ekipe
                  </td>
                  <td className="border-b border-r border-slate-600/40 px-3 py-2 text-center font-medium">
                    Aktivnosti
                  </td>
                  {dayHeaders.map((day) => (
                    <td
                      key={day}
                      colSpan={2}
                      className="border-b border-r border-slate-600/40 px-3 py-2 text-center font-medium"
                    >
                      {day}
                    </td>
                  ))}
                 <td className="border-b border-r border-slate-600/40 px-3 py-2 text-center font-medium">
                    {selectedDaysLabel}
                  </td>
                  <td className="border-b border-slate-600/40 px-3 py-2 text-center font-medium">
                    -
                  </td>
                </tr>

                {teamRows.map((row, index) => (
                  <tr key={row} className="hover:bg-slate-700/20">
                    <td className="border-b border-r border-slate-700/30 px-3 py-2">
                      Ekipa {row}
                    </td>
                    <td className="border-b border-r border-slate-700/30 px-3 py-2">
                      -
                    </td>
                    {dayHeaders.flatMap((day) => [
                      <td
                        key={`${row}-${day}-team`}
                        className="border-b border-r border-slate-700/30 px-3 py-2 text-center"
                      >
                        {`Ekipa ${row}, ${day}`}
                      </td>,
                      <td
                        key={`${row}-${day}-hours`}
                        className="border-b border-r border-slate-700/30 px-3 py-2 text-center"
                      >
                        {`${day} [h]`}
                      </td>,
                    ])}
                    {index === 0 && (
                      <>
                      <td className="border-b border-r border-slate-600/40 px-3 py-2 text-center font-medium">
                    Kolicina
                  </td>
                  <td className="border-b border-r border-slate-600/40 px-3 py-2 text-center font-medium">
                    Norma
                  </td>
                  <td className="border-b border-r border-slate-600/40 px-3 py-2 text-center font-medium">
                    Ukupno
                  </td>
                    <td className="border-b border-r border-slate-700/30 px-3 py-2 text-center">
                      h/dan
                    </td>
                    <td className="border-b border-r border-slate-700/30 px-3 py-2 text-center">
                      broj
                    </td>
                    <td className="border-b border-r border-slate-700/30 px-3 py-2 text-center">
                      ukupno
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
