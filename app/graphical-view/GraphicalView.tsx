"use client";

import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type ChangeEvent } from "react";
import { useTranslation } from "../i18n/TranslationProvider";
import { PlanningControls } from "../root/PlanningControls";
import { useProjectStore } from "../stores/projectStore";

type UploadedFile = {
  id: string;
  file: File;
};

export function GraphicalView() {
  const { t } = useTranslation();
  const params = useParams<{ projectId?: string }>();
  const projectIdFromRoute = params?.projectId;
  const selectedProjectId = useProjectStore((state) => state.selectedProjectId);
  const router = useRouter();
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [selectedFileId, setSelectedFileId] = useState("");
  const [textPreview, setTextPreview] = useState("");
  const [isNormModalOpen, setIsNormModalOpen] = useState(false);

  const hasFiles = useMemo(() => uploadedFiles.length > 0, [uploadedFiles]);
  const selectedFile = useMemo(
    () => uploadedFiles.find((item) => item.id === selectedFileId),
    [uploadedFiles, selectedFileId],
  );

  const isTextFile = useMemo(() => {
    if (!selectedFile) {
      return false;
    }

    return (
      selectedFile.file.type.startsWith("text/") ||
      /\.(txt|csv|json|md|xml)$/i.test(selectedFile.file.name)
    );
  }, [selectedFile]);

  const isImageFile = useMemo(() => {
    if (!selectedFile) {
      return false;
    }

    return (
      selectedFile.file.type.startsWith("image/") ||
      /\.svg$/i.test(selectedFile.file.name)
    );
  }, [selectedFile]);

  const isPdfFile = useMemo(() => {
    if (!selectedFile) {
      return false;
    }

    return (
      selectedFile.file.type === "application/pdf" ||
      /\.pdf$/i.test(selectedFile.file.name)
    );
  }, [selectedFile]);

  const objectUrl = useMemo(() => {
    if (!selectedFile || !(isImageFile || isPdfFile)) {
      return "";
    }

    return URL.createObjectURL(selectedFile.file);
  }, [selectedFile, isImageFile, isPdfFile]);

  useEffect(() => {
    if (!selectedProjectId && !projectIdFromRoute) {
      router.replace("/");
    }
  }, [projectIdFromRoute, router, selectedProjectId]);

  useEffect(() => {
    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [objectUrl]);

  useEffect(() => {
    if (!selectedFile || !isTextFile) {
      return;
    }

    let cancelled = false;

    selectedFile.file
      .text()
      .then((content) => {
        if (!cancelled) {
          setTextPreview(content.slice(0, 4000));
        }
      })
      .catch(() => {
        if (!cancelled) {
          setTextPreview("");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [selectedFile, isTextFile]);

  const handleUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    if (!files.length) {
      return;
    }

    setUploadedFiles((prev) => {
      const existingIds = new Set(prev.map((item) => item.id));
      const additions = files
        .map((file) => ({
          id: `${file.name}-${file.size}-${file.lastModified}`,
          file,
        }))
        .filter((item) => !existingIds.has(item.id));
      const merged = [...prev, ...additions];

      if (!selectedFileId && merged.length > 0) {
        setSelectedFileId(merged[0].id);
      }

      return merged;
    });

    event.target.value = "";
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-7.5rem)] max-w-7xl gap-6">
      <aside className="w-full max-w-sm rounded-xl border border-slate-600/40 bg-gradient-to-b from-[#111820] to-[#0d131b] p-5 shadow-[0_10px_25px_rgba(0,0,0,0.4)]">
        <h1 className="text-lg font-semibold tracking-wide text-slate-100">
          {t("graphical_view.title.label")}
        </h1>

        <div className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="file-upload"
              className="inline-flex cursor-pointer items-center justify-center rounded-md border border-slate-500/50 bg-slate-700/40 px-4 py-2 text-sm font-medium text-slate-100 transition-colors hover:bg-slate-600/40"
            >
              {t("graphical_view.upload_files.button")}
            </label>
            <input
              id="file-upload"
              type="file"
              multiple
              onChange={handleUpload}
              className="sr-only"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              {t("graphical_view.file_selection.label")}
            </label>
            <select
              value={selectedFileId}
              onChange={(event) => setSelectedFileId(event.target.value)}
              className="w-full rounded-md border border-slate-600/60 bg-[#1a2230] px-3 py-2 text-sm text-slate-100 outline-none transition-colors focus:border-slate-400"
            >
              {!hasFiles && (
                <option value="">{t("graphical_view.file_selection.no_files")}</option>
              )}
              {uploadedFiles.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.file.name}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => setIsNormModalOpen(true)}
            className="w-full rounded-md border border-slate-500/50 bg-slate-700/35 px-4 py-2 text-sm font-medium text-slate-100 transition-colors hover:bg-slate-600/40"
          >
            {t("graphical_view.norms.button")}
          </button>

          <div className="border-t border-slate-600/30 pt-4">
            <PlanningControls />
          </div>
        </div>
      </aside>

      <section className="flex-1 rounded-xl border border-slate-600/30 bg-gradient-to-b from-[#1b2736]/70 to-[#141c27]/70 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
        {!selectedFile && (
          <div className="flex h-full min-h-72 items-center justify-center rounded-lg border border-dashed border-slate-500/30 text-sm text-slate-300">
            {t("graphical_view.preview.empty_state")}
          </div>
        )}

        {selectedFile && (
          <div className="h-full min-h-72 overflow-hidden rounded-lg border border-slate-500/40 bg-[#0f1722]/70">
            {isImageFile && objectUrl && (
              <div className="relative h-[calc(100vh-12rem)] w-full">
                <Image
                  src={objectUrl}
                  alt={selectedFile.file.name}
                  fill
                  unoptimized
                  className="object-contain"
                />
              </div>
            )}

            {isPdfFile && objectUrl && (
              <iframe
                title={selectedFile.file.name}
                src={objectUrl}
                className="h-[calc(100vh-12rem)] w-full"
              />
            )}

            {isTextFile && (
              <pre className="h-[calc(100vh-12rem)] overflow-auto whitespace-pre-wrap break-words p-4 text-sm text-slate-200">
                {textPreview || t("graphical_view.preview.empty_file")}
              </pre>
            )}

            {!isImageFile && !isPdfFile && !isTextFile && (
              <div className="flex h-[calc(100vh-12rem)] items-center justify-center px-6 text-center text-sm text-slate-300">
                {t("graphical_view.preview.unsupported")}
              </div>
            )}
          </div>
        )}
      </section>

      {isNormModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
          <div className="w-full max-w-2xl rounded-xl border border-slate-500/40 bg-gradient-to-b from-[#182332] to-[#111820] p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-100">
                {t("graphical_view.norms.modal_title")}
              </h2>
              <button
                type="button"
                onClick={() => setIsNormModalOpen(false)}
                className="rounded-md border border-slate-500/40 px-3 py-1 text-sm text-slate-200 hover:bg-slate-700/30"
              >
                {t("graphical_view.norms.close")}
              </button>
            </div>

            <div className="h-56 rounded-lg border border-dashed border-slate-500/40" />
          </div>
        </div>
      )}
    </div>
  );
}
