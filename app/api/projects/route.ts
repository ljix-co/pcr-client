import { NextResponse } from "next/server";
import {
  createProject,
  getProjects,
  PcrServiceRequestError,
} from "../../services/pcr-service-client";

export async function GET() {
  try {
    const projects = await getProjects();
    return NextResponse.json(projects);
  } catch (error) {
    if (error instanceof PcrServiceRequestError) {
      return NextResponse.json(
        {
          error: "projects_api.fetch_failed",
          details: error.responseBody || error.message,
        },
        { status: error.status },
      );
    }

    return NextResponse.json(
      { error: "projects_api.fetch_failed" },
      { status: 502 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { name?: unknown };
    const name = typeof body.name === "string" ? body.name.trim() : "";

    if (!name) {
      return NextResponse.json(
        { error: "projects_api.name_required" },
        { status: 400 },
      );
    }

    const project = await createProject({ name });
    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    if (error instanceof PcrServiceRequestError) {
      return NextResponse.json(
        {
          error: "projects_api.create_failed",
          details: error.responseBody || error.message,
        },
        { status: error.status },
      );
    }

    return NextResponse.json(
      { error: "projects_api.create_failed" },
      { status: 502 },
    );
  }
}
