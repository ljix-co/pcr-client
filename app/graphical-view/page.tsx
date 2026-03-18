"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useProjectStore } from "../stores/projectStore";

export default function LegacyGraphicalViewRoute() {
  const router = useRouter();
  const selectedProjectId = useProjectStore((state) => state.selectedProjectId);

  useEffect(() => {
    if (selectedProjectId) {
      router.replace(`/projects/${selectedProjectId}/graphical-view`);
      return;
    }

    router.replace("/");
  }, [router, selectedProjectId]);

  return null;
}
