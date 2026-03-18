"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "../i18n/TranslationProvider";
import { useProjectStore } from "../stores/projectStore";

export function ProjectsHomeView() {
  const { t } = useTranslation();
  const router = useRouter();
  const [newProjectName, setNewProjectName] = useState("");

  const projects = useProjectStore((state) => state.projects);
  const selectedProjectId = useProjectStore((state) => state.selectedProjectId);
  const isLoading = useProjectStore((state) => state.isLoading);
  const isSubmitting = useProjectStore((state) => state.isSubmitting);
  const fetchErrorKey = useProjectStore((state) => state.fetchErrorKey);
  const createErrorKey = useProjectStore((state) => state.createErrorKey);
  const fetchProjects = useProjectStore((state) => state.fetchProjects);
  const selectProject = useProjectStore((state) => state.selectProject);
  const createProject = useProjectStore((state) => state.createProject);
  const setCreateErrorKey = useProjectStore((state) => state.setCreateErrorKey);

  useEffect(() => {
    void fetchProjects();
  }, [fetchProjects]);

  const handleSelectProject = async (projectId: string) => {
    await selectProject(projectId);
    router.push(`/projects/${projectId}/graphical-view`);
  };

  const handleCreateProject = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const createdProject = await createProject(newProjectName);
    if (createdProject) {
      setNewProjectName("");
      router.push(`/projects/${createdProject.id}/graphical-view`);
    }
  };

  return (
    <div className="mx-auto grid min-h-[calc(100vh-7.5rem)] max-w-7xl gap-6 md:grid-cols-2">
      <section className="rounded-xl border border-slate-600/40 bg-gradient-to-b from-[#111820] to-[#0d131b] p-5 shadow-[0_10px_25px_rgba(0,0,0,0.4)]">
        <h1 className="text-lg font-semibold tracking-wide text-slate-100">
          {t("projects_home.left_panel.title")}
        </h1>

        {isLoading && (
          <p className="mt-4 text-sm text-slate-300">
            {t("projects_home.left_panel.loading")}
          </p>
        )}

        {!isLoading && projects.length === 0 && (
          <p className="mt-4 text-sm text-slate-300">
            {t("projects_home.left_panel.empty")}
          </p>
        )}
        {fetchErrorKey && (
          <p className="mt-4 text-sm text-rose-300">{t(fetchErrorKey)}</p>
        )}

        {!isLoading && projects.length > 0 && (
          <ul className="mt-4 space-y-2">
            {projects.map((project) => {
              const isSelected = selectedProjectId === project.id;
              return (
                <li key={project.id}>
                  <button
                    type="button"
                    onClick={() => void handleSelectProject(project.id)}
                    className={`w-full rounded-md border px-3 py-2 text-left text-sm transition-colors ${
                      isSelected
                        ? "border-slate-400/70 bg-slate-600/40 text-white"
                        : "border-slate-700/70 bg-slate-900/35 text-slate-200 hover:border-slate-500/60"
                    }`}
                    aria-pressed={isSelected}
                  >
                    {project.name}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="rounded-xl border border-slate-600/40 bg-gradient-to-b from-[#111820] to-[#0d131b] p-5 shadow-[0_10px_25px_rgba(0,0,0,0.4)]">
        <h2 className="text-lg font-semibold tracking-wide text-slate-100">
          {t("projects_home.right_panel.title")}
        </h2>

        <form onSubmit={handleCreateProject} className="mt-4 space-y-3">
          <label
            htmlFor="project-name"
            className="block text-sm font-medium text-slate-300"
          >
            {t("projects_home.right_panel.name_label")}
          </label>
          <input
            id="project-name"
            type="text"
            value={newProjectName}
            onChange={(event) => {
              setNewProjectName(event.target.value);
              if (createErrorKey) {
                setCreateErrorKey("");
              }
            }}
            placeholder={t("projects_home.right_panel.name_placeholder")}
            className="w-full rounded-md border border-slate-600/60 bg-[#1a2230] px-3 py-2 text-sm text-slate-100 outline-none transition-colors placeholder:text-slate-400 focus:border-slate-400"
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-md border border-slate-500/50 bg-slate-700/40 px-4 py-2 text-sm font-medium text-slate-100 transition-colors hover:bg-slate-600/40 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting
              ? t("projects_home.right_panel.create_loading")
              : t("projects_home.right_panel.create_button")}
          </button>
        </form>
        {createErrorKey && (
          <p className="mt-4 text-sm text-rose-300">{t(createErrorKey)}</p>
        )}
      </section>
    </div>
  );
}
