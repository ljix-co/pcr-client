import "server-only";
import type { ProjectRecord, TeamRecord, TeamType } from "../types/pcrDomainTypes";

type CreateProjectInput = {
  name: string;
};

export class PcrServiceRequestError extends Error {
  status: number;
  responseBody: string;

  constructor(message: string, status: number, responseBody: string) {
    super(message);
    this.name = "PcrServiceRequestError";
    this.status = status;
    this.responseBody = responseBody;
  }
}

function buildProjectId(name: string) {
  const sanitized = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return `${sanitized || "project"}-${crypto.randomUUID()}`;
}

async function requestFromPcrService<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const fromEnv = process.env.PCR_SERVICE_BASE_URL?.trim();
  const baseUrl =
    fromEnv && fromEnv.length > 0
      ? fromEnv.replace(/\/+$/, "")
      : "http://localhost:3000";

  const primaryUrl = `${baseUrl}${path}`;
  const fallbackUrl =
    path.startsWith("/api/") || baseUrl.match(/\/api$/i)
      ? null
      : `${baseUrl}/api${path}`;

  const response = await fetch(primaryUrl, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });

  if (
    !response.ok &&
    fallbackUrl &&
    response.status >= 500
  ) {
    const responseBody = await response.text();
    if (responseBody.includes("FUNCTION_INVOCATION_FAILED")) {
      const fallbackResponse = await fetch(fallbackUrl, {
        ...init,
        headers: {
          "Content-Type": "application/json",
          ...(init?.headers ?? {}),
        },
        cache: "no-store",
      });

      if (!fallbackResponse.ok) {
        const fallbackBody = await fallbackResponse.text();
        throw new PcrServiceRequestError(
          `PCR service request failed: ${init?.method ?? "GET"} ${path}`,
          fallbackResponse.status,
          fallbackBody,
        );
      }

      return (await fallbackResponse.json()) as T;
    }

    throw new PcrServiceRequestError(
      `PCR service request failed: ${init?.method ?? "GET"} ${path}`,
      response.status,
      responseBody,
    );
  }

  if (!response.ok) {
    const responseBody = await response.text();
    throw new PcrServiceRequestError(
      `PCR service request failed: ${init?.method ?? "GET"} ${path}`,
      response.status,
      responseBody,
    );
  }

  return (await response.json()) as T;
}

export function getProjects(): Promise<ProjectRecord[]> {
  return requestFromPcrService<ProjectRecord[]>("/projects", {
    method: "GET",
  });
}

export function createProject(input: CreateProjectInput): Promise<ProjectRecord> {
  return requestFromPcrService<ProjectRecord>("/projects", {
    method: "POST",
    body: JSON.stringify({
      id: buildProjectId(input.name),
      name: input.name,
      totalNumberOfDays: 1,
      shiftHours: 8,
      startDate: null,
      endDate: null,
    }),
  });
}

export function getProjectDateRange(
  projectId: string,
): Promise<{ startDate: string | null; endDate: string | null }> {
  return requestFromPcrService<{ startDate: string | null; endDate: string | null }>(
    `/projects/${projectId}/date-range`,
    {
      method: "GET",
    },
  );
}

export function updateProjectDateRange(
  projectId: string,
  input: { startDate: string | null; endDate: string | null },
): Promise<ProjectRecord> {
  return requestFromPcrService<ProjectRecord>(`/projects/${projectId}/date-range`, {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function getTeamSelection(
  projectId: string,
): Promise<{ teamTypes: TeamType[]; teams: TeamRecord[] }> {
  return requestFromPcrService<{ teamTypes: TeamType[]; teams: TeamRecord[] }>(
    `/projects/${projectId}/teams/selection`,
    {
      method: "GET",
    },
  );
}

export function updateTeamSelection(
  projectId: string,
  input: { teamTypes: TeamType[] },
): Promise<{ teamTypes: TeamType[]; teams: TeamRecord[] }> {
  return requestFromPcrService<{ teamTypes: TeamType[]; teams: TeamRecord[] }>(
    `/projects/${projectId}/teams/selection`,
    {
      method: "POST",
      body: JSON.stringify(input),
    },
  );
}
