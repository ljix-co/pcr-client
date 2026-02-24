"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type PlanningContextValue = {
  teamCount: number;
  setTeamCount: (value: number) => void;
  startDate: string;
  setStartDate: (value: string) => void;
  endDate: string;
  setEndDate: (value: string) => void;
};

const PlanningContext = createContext<PlanningContextValue | undefined>(
  undefined,
);

export function PlanningProvider({ children }: { children: ReactNode }) {
  const [teamCount, setTeamCount] = useState<number>(2);
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");

  return (
    <PlanningContext.Provider
      value={{
        teamCount,
        setTeamCount,
        startDate,
        setStartDate,
        endDate,
        setEndDate,
      }}
    >
      {children}
    </PlanningContext.Provider>
  );
}

export function usePlanning() {
  const ctx = useContext(PlanningContext);
  if (!ctx) {
    throw new Error("usePlanning must be used within PlanningProvider");
  }
  return ctx;
}
