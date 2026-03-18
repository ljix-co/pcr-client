"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useProjectStore } from "../stores/projectStore";

export default function LegacyTabelarRoute() {
  const router = useRouter();
  const selectedProjectId = useProjectStore((state) => state.selectedProjectId);

  useEffect(() => {
    if (selectedProjectId) {
      router.replace(`/projects/${selectedProjectId}/tabelar-view`);
      return;
    }

    router.replace("/");
  }, [router, selectedProjectId]);

  return null;
}
