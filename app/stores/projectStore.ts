"use client";

import { create } from "zustand";
import type { ProjectRecord, TeamRecord, TeamType } from "../types/pcrDomainTypes";

type ProjectStore = {
  projects: ProjectRecord[];
  selectedProjectId: string;
  teams: TeamRecord[];
  selectedTeamTypes: TeamType[];
  startDate: string;
  endDate: string;
  isLoading: boolean;
  isSubmitting: boolean;
  isPlanningLoading: boolean;
  isPlanningSaving: boolean;
  fetchErrorKey: string;
  createErrorKey: string;
  planningErrorKey: string;
  fetchProjects: () => Promise<void>;
  selectProject: (projectId: string) => Promise<void>;
  createProject: (name: string) => Promise<ProjectRecord | null>;
  setCreateErrorKey: (errorKey: string) => void;
  setDateRange: (startDate: string, endDate: string) => void;
  saveDateRange: () => Promise<void>;
  toggleTeamType: (teamType: TeamType) => Promise<void>;
};

function getSelectedProjectIdFromProjects(
  projects: ProjectRecord[],
  currentProjectId: string,
) {
  return projects.some((project) => project.id === currentProjectId)
    ? currentProjectId
    : "";
}

export const useProjectStore = create<ProjectStore>((set, get) => ({
  projects: [],
  selectedProjectId: "",
  teams: [],
  selectedTeamTypes: [],
  startDate: "",
  endDate: "",
  isLoading: false,
  isSubmitting: false,
  isPlanningLoading: false,
  isPlanningSaving: false,
  fetchErrorKey: "",
  createErrorKey: "",
  planningErrorKey: "",

  fetchProjects: async () => {
    set({ isLoading: true, fetchErrorKey: "" });
    try {
      const response = await fetch("/api/projects", {
        method: "GET",
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("projects_home.errors.fetch_failed");
      }

      const projects = (await response.json()) as ProjectRecord[];
      const selectedProjectId = getSelectedProjectIdFromProjects(
        projects,
        get().selectedProjectId,
      );

      set({
        projects,
        selectedProjectId,
      });

      if (selectedProjectId) {
        await get().selectProject(selectedProjectId);
      }
    } catch {
      set({ fetchErrorKey: "projects_home.errors.fetch_failed" });
    } finally {
      set({ isLoading: false });
    }
  },

  selectProject: async (projectId: string) => {
    if (!projectId) {
      set({
        selectedProjectId: "",
        selectedTeamTypes: [],
        teams: [],
        startDate: "",
        endDate: "",
      });
      return;
    }

    set({
      selectedProjectId: projectId,
      isPlanningLoading: true,
      planningErrorKey: "",
    });

    try {
      const [dateRangeResponse, teamSelectionResponse] = await Promise.all([
        fetch(`/api/projects/${projectId}/date-range`, {
          method: "GET",
          cache: "no-store",
        }),
        fetch(`/api/projects/${projectId}/teams/selection`, {
          method: "GET",
          cache: "no-store",
        }),
      ]);

      if (!dateRangeResponse.ok || !teamSelectionResponse.ok) {
        throw new Error("planning_controls.errors.load_failed");
      }

      const dateRange = (await dateRangeResponse.json()) as {
        startDate: string | null;
        endDate: string | null;
      };
      const teamSelection = (await teamSelectionResponse.json()) as {
        teamTypes: TeamType[];
        teams: TeamRecord[];
      };

      set({
        startDate: dateRange.startDate ?? "",
        endDate: dateRange.endDate ?? "",
        selectedTeamTypes: teamSelection.teamTypes,
        teams: teamSelection.teams,
      });
    } catch {
      set({ planningErrorKey: "planning_controls.errors.load_failed" });
    } finally {
      set({ isPlanningLoading: false });
    }
  },

  createProject: async (name: string) => {
    const trimmedName = name.trim();
    if (!trimmedName) {
      set({ createErrorKey: "projects_home.errors.name_required" });
      return null;
    }

    set({ isSubmitting: true, createErrorKey: "" });
    try {
      const response = await fetch("/api/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: trimmedName }),
      });

      if (!response.ok) {
        throw new Error("projects_home.errors.create_failed");
      }

      const createdProject = (await response.json()) as ProjectRecord;
      const projects = [...get().projects, createdProject];
      set({
        projects,
        selectedProjectId: createdProject.id,
      });

      await get().selectProject(createdProject.id);
      return createdProject;
    } catch {
      set({ createErrorKey: "projects_home.errors.create_failed" });
      return null;
    } finally {
      set({ isSubmitting: false });
    }
  },

  setCreateErrorKey: (errorKey: string) => {
    set({ createErrorKey: errorKey });
  },

  setDateRange: (startDate: string, endDate: string) => {
    set({ startDate, endDate });
  },

  saveDateRange: async () => {
    const { selectedProjectId, startDate, endDate } = get();
    if (!selectedProjectId) {
      return;
    }

    const persistedStartDate = startDate && endDate ? startDate : null;
    const persistedEndDate = startDate && endDate ? endDate : null;

    set({ isPlanningSaving: true, planningErrorKey: "" });
    try {
      const response = await fetch(`/api/projects/${selectedProjectId}/date-range`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          startDate: persistedStartDate,
          endDate: persistedEndDate,
        }),
      });

      if (!response.ok) {
        throw new Error("planning_controls.errors.save_date_range_failed");
      }

      const updatedProject = (await response.json()) as ProjectRecord;
      set({
        projects: get().projects.map((project) =>
          project.id === updatedProject.id ? updatedProject : project,
        ),
      });
    } catch {
      set({ planningErrorKey: "planning_controls.errors.save_date_range_failed" });
    } finally {
      set({ isPlanningSaving: false });
    }
  },

  toggleTeamType: async (teamType: TeamType) => {
    const { selectedProjectId, selectedTeamTypes } = get();
    if (!selectedProjectId) {
      return;
    }

    const nextTeamTypes = selectedTeamTypes.includes(teamType)
      ? selectedTeamTypes.filter((value) => value !== teamType)
      : [...selectedTeamTypes, teamType];

    set({
      isPlanningSaving: true,
      planningErrorKey: "",
      selectedTeamTypes: nextTeamTypes,
    });

    try {
      const response = await fetch(
        `/api/projects/${selectedProjectId}/teams/selection`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ teamTypes: nextTeamTypes }),
        },
      );

      if (!response.ok) {
        throw new Error("planning_controls.errors.save_team_selection_failed");
      }

      const payload = (await response.json()) as {
        teamTypes: TeamType[];
        teams: TeamRecord[];
      };
      set({
        selectedTeamTypes: payload.teamTypes,
        teams: payload.teams,
      });
    } catch {
      set({
        selectedTeamTypes,
        planningErrorKey: "planning_controls.errors.save_team_selection_failed",
      });
    } finally {
      set({ isPlanningSaving: false });
    }
  },
}));
