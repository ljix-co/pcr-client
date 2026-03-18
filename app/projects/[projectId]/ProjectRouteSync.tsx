"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { useProjectStore } from "../../stores/projectStore";

export function ProjectRouteSync() {
  const params = useParams<{ projectId: string }>();
  const projectIdFromRoute = params.projectId;
  const selectedProjectId = useProjectStore((state) => state.selectedProjectId);
  const selectProject = useProjectStore((state) => state.selectProject);

  useEffect(() => {
    if (!projectIdFromRoute || selectedProjectId === projectIdFromRoute) {
      return;
    }

    void selectProject(projectIdFromRoute);
  }, [projectIdFromRoute, selectProject, selectedProjectId]);

  return null;
}
