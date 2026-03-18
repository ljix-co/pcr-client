import { NextResponse } from "next/server";
import {
  getProjectDateRange,
  PcrServiceRequestError,
  updateProjectDateRange,
} from "../../../../services/pcr-service-client";

type RouteContext = {
  params: Promise<{ projectId: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  try {
    const { projectId } = await context.params;
    const payload = await getProjectDateRange(projectId);
    return NextResponse.json(payload);
  } catch (error) {
    if (error instanceof PcrServiceRequestError) {
      return NextResponse.json(
        {
          error: "projects_api.date_range.fetch_failed",
          details: error.responseBody || error.message,
        },
        { status: error.status },
      );
    }

    return NextResponse.json(
      { error: "projects_api.date_range.fetch_failed" },
      { status: 502 },
    );
  }
}

export async function POST(request: Request, context: RouteContext) {
  try {
    const { projectId } = await context.params;
    const body = (await request.json()) as {
      startDate?: unknown;
      endDate?: unknown;
    };

    const startDate = typeof body.startDate === "string" ? body.startDate : null;
    const endDate = typeof body.endDate === "string" ? body.endDate : null;

    const updatedProject = await updateProjectDateRange(projectId, {
      startDate,
      endDate,
    });
    return NextResponse.json(updatedProject);
  } catch (error) {
    if (error instanceof PcrServiceRequestError) {
      return NextResponse.json(
        {
          error: "projects_api.date_range.update_failed",
          details: error.responseBody || error.message,
        },
        { status: error.status },
      );
    }

    return NextResponse.json(
      { error: "projects_api.date_range.update_failed" },
      { status: 502 },
    );
  }
}
