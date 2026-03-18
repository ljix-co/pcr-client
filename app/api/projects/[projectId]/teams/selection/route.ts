import { NextResponse } from "next/server";
import {
  getTeamSelection,
  PcrServiceRequestError,
  updateTeamSelection,
} from "../../../../../services/pcr-service-client";
import { TEAM_TYPE_VALUES, type TeamType } from "../../../../../types/pcrDomainTypes";

type RouteContext = {
  params: Promise<{ projectId: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  try {
    const { projectId } = await context.params;
    const payload = await getTeamSelection(projectId);
    return NextResponse.json(payload);
  } catch (error) {
    if (error instanceof PcrServiceRequestError) {
      return NextResponse.json(
        {
          error: "projects_api.team_selection.fetch_failed",
          details: error.responseBody || error.message,
        },
        { status: error.status },
      );
    }

    return NextResponse.json(
      { error: "projects_api.team_selection.fetch_failed" },
      { status: 502 },
    );
  }
}

export async function POST(request: Request, context: RouteContext) {
  try {
    const { projectId } = await context.params;
    const body = (await request.json()) as { teamTypes?: unknown };
    const rawTeamTypes = Array.isArray(body.teamTypes) ? body.teamTypes : [];

    const teamTypes = rawTeamTypes.filter(
      (teamType): teamType is TeamType =>
        typeof teamType === "string" && TEAM_TYPE_VALUES.includes(teamType as TeamType),
    );

    const payload = await updateTeamSelection(projectId, { teamTypes });
    return NextResponse.json(payload);
  } catch (error) {
    if (error instanceof PcrServiceRequestError) {
      return NextResponse.json(
        {
          error: "projects_api.team_selection.update_failed",
          details: error.responseBody || error.message,
        },
        { status: error.status },
      );
    }

    return NextResponse.json(
      { error: "projects_api.team_selection.update_failed" },
      { status: 502 },
    );
  }
}
