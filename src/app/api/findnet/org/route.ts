import { NextRequest, NextResponse } from "next/server";
import {
  getAllInstitutions,
  getInstitutionById,
  getInstitutionDesks,
  getOrgAnalytics,
  getOrgDashboardStats,
  submitOnboardingApplication,
  OnboardingApplication,
} from "@/lib/findnet-org";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const action = searchParams.get("action") || "list";
    const orgId = searchParams.get("orgId");

    if (action === "stats") {
      const stats = getOrgDashboardStats();
      return NextResponse.json({ success: true, stats });
    }

    if (orgId) {
      const org = getInstitutionById(orgId);
      if (!org) {
        return NextResponse.json({ success: false, error: "Organization not found" }, { status: 404 });
      }

      if (action === "desks") {
        const desks = getInstitutionDesks(orgId);
        return NextResponse.json({ success: true, desks });
      }

      if (action === "analytics") {
        const analytics = getOrgAnalytics(orgId);
        return NextResponse.json({ success: true, analytics });
      }

      return NextResponse.json({ success: true, organization: org });
    }

    // Default: list all
    const organizations = getAllInstitutions();
    const stats = getOrgDashboardStats();

    return NextResponse.json({
      success: true,
      organizations,
      stats,
    });
  } catch (error) {
    console.error("FINDNET Org API Error:", error);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as OnboardingApplication;

    if (!body.name || !body.type || !body.city || !body.state || !body.contactEmail) {
      return NextResponse.json(
        { success: false, error: "Required fields missing (name, type, city, state, contactEmail)" },
        { status: 400 }
      );
    }

    const newOrg = submitOnboardingApplication(body);

    return NextResponse.json(
      {
        success: true,
        message: "Organization onboarding application submitted successfully",
        organization: newOrg,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("FINDNET Org Onboarding Error:", error);
    return NextResponse.json({ success: false, error: "Failed to process onboarding" }, { status: 500 });
  }
}
