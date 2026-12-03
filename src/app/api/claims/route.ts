import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  saveLocalClaim,
  getLocalClaims,
  updateLocalClaimStatus,
  StoredClaim,
  StoredClaimStatus,
} from "@/lib/claim-store";

export const dynamic = "force-dynamic";

async function resolveDbUserId(email?: string | null, fallbackName?: string | null) {
  if (!process.env.DATABASE_URL || !email) return null;
  const normalized = email.toLowerCase().trim();
  const found = await prisma.user.findUnique({ where: { email: normalized } });
  if (found) return found.id;

  const placeholder = await prisma.user.create({
    data: {
      email: normalized,
      passwordHash: "session-synced-account",
      name: fallbackName || "VASTUU Citizen",
      role: "USER",
    },
  });
  return placeholder.id;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const mine = searchParams.get("mine") === "true";
    const all = searchParams.get("all") === "true";
    const session = await getServerSession(authOptions);
    const sessionUser = session?.user as unknown as
      | { id?: string; email?: string | null }
      | undefined;

    if (process.env.DATABASE_URL) {
      try {
        const whereClause =
          mine && sessionUser?.email
            ? { claimant: { email: sessionUser.email.toLowerCase().trim() } }
            : all
            ? {}
            : mine
            ? { claimantId: "__none__" }
            : {};

        const dbClaims = await prisma.claim.findMany({
          where: whereClause,
          include: {
            report: { select: { id: true, title: true, type: true } },
            claimant: { select: { id: true, email: true, name: true } },
            answers: { take: 1, orderBy: { createdAt: "desc" } },
          },
          orderBy: { createdAt: "desc" },
          take: 100,
        });

        const mapped: StoredClaim[] = dbClaims.map((c) => ({
          id: c.id,
          auditId: `CLM-${c.id.slice(-6).toUpperCase()}`,
          reportId: c.reportId,
          reportTitle: c.report?.title || "Registry Item",
          reportType: (c.report?.type as "LOST" | "FOUND") || "FOUND",
          claimantUserId: c.claimantId,
          claimantEmail: c.claimant?.email,
          claimantName: c.claimant?.name || "VASTUU Citizen",
          proofDetails: c.answers?.[0]?.answer || "Double-blind ownership proof submitted",
          challengeQuestion: c.answers?.[0]?.question,
          status: (c.status as StoredClaimStatus) || "SUBMITTED",
          createdAt: c.createdAt.toISOString(),
          updatedAt: c.updatedAt.toISOString(),
        }));

        // Merge with any local claims not in DB
        const dbIds = new Set(mapped.map((m) => m.id));
        const localFallback = getLocalClaims().filter((lc) => {
          if (dbIds.has(lc.id)) return false;
          if (mine) {
            if (!sessionUser) return false;
            return (
              (sessionUser.id && lc.claimantUserId === sessionUser.id) ||
              (sessionUser.email &&
                lc.claimantEmail?.toLowerCase() === sessionUser.email.toLowerCase().trim())
            );
          }
          return true;
        });

        const combined = [...mapped, ...localFallback];
        return NextResponse.json({
          success: true,
          claims: combined,
          totalCount: combined.length,
        });
      } catch {
        // Gracefully fall back to local claims store
      }
    }

    let claims = getLocalClaims();
    if (mine) {
      if (!sessionUser) {
        return NextResponse.json({ success: true, claims: [], totalCount: 0 });
      }
      claims = claims.filter(
        (c) =>
          (sessionUser.id && c.claimantUserId === sessionUser.id) ||
          (sessionUser.email &&
            c.claimantEmail?.toLowerCase() === sessionUser.email.toLowerCase().trim())
      );
    }

    return NextResponse.json({
      success: true,
      claims,
      totalCount: claims.length,
    });
  } catch (error) {
    console.error("GET /api/claims error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to retrieve verification claims." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    const body = await request.json();

    const {
      reportId,
      reportTitle,
      reportType,
      matchCandidateId,
      proofDetails,
      challengeQuestion,
    } = body;

    if (!reportId || !proofDetails || !String(proofDetails).trim()) {
      return NextResponse.json(
        { success: false, error: "Please enter verification proof details before submitting." },
        { status: 400 }
      );
    }

    const sessionUser = session?.user as unknown as
      | { id?: string; email?: string | null; name?: string | null }
      | undefined;

    const claimantEmail = sessionUser?.email?.toLowerCase().trim() || "user@vastuu.in";
    const claimantName = sessionUser?.name || "VASTUU Citizen";
    const claimantUserId = sessionUser?.id || "usr-citizen-1";

    const randomCode = Math.floor(100000 + Math.random() * 900000);
    const auditId = `CLM-${randomCode}`;
    const nowIso = new Date().toISOString();

    if (process.env.DATABASE_URL) {
      try {
        const dbUserId = await resolveDbUserId(claimantEmail, claimantName);
        const targetReport = await prisma.report.findUnique({
          where: { id: String(reportId).toLowerCase().trim() },
        });

        if (dbUserId && targetReport) {
          const created = await prisma.claim.create({
            data: {
              reportId: targetReport.id,
              claimantId: dbUserId,
              status: "SUBMITTED",
              answers: {
                create: [
                  {
                    question:
                      challengeQuestion ||
                      (reportType === "LOST"
                        ? "Found Sighting / Handover Details"
                        : "Double-Blind Ownership Verification"),
                    answer: String(proofDetails).trim(),
                  },
                ],
              },
            },
          });

          const claimRecord: StoredClaim = {
            id: created.id,
            auditId: `CLM-${created.id.slice(-6).toUpperCase()}`,
            reportId: targetReport.id,
            reportTitle: reportTitle || targetReport.title,
            reportType: (reportType as "LOST" | "FOUND") || (targetReport.type as "LOST" | "FOUND"),
            matchCandidateId,
            claimantUserId: dbUserId,
            claimantEmail,
            claimantName,
            proofDetails: String(proofDetails).trim(),
            challengeQuestion,
            status: "SUBMITTED",
            createdAt: created.createdAt.toISOString(),
            updatedAt: created.updatedAt.toISOString(),
          };

          return NextResponse.json({ success: true, claim: claimRecord }, { status: 201 });
        }
      } catch {
        // Fallback to local claim store if DB report row isn't present or DB unavailable
      }
    }

    const localClaim = saveLocalClaim({
      id: `clm-${Date.now()}`,
      auditId,
      reportId: String(reportId),
      reportTitle: reportTitle || "Belonging Verification",
      reportType: reportType === "LOST" ? "LOST" : "FOUND",
      matchCandidateId,
      claimantUserId,
      claimantEmail,
      claimantName,
      proofDetails: String(proofDetails).trim(),
      challengeQuestion,
      status: "SUBMITTED",
      createdAt: nowIso,
      updatedAt: nowIso,
    });

    return NextResponse.json({ success: true, claim: localClaim }, { status: 201 });
  } catch (error) {
    console.error("POST /api/claims error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to submit verification claim." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, status } = body as { id?: string; status?: StoredClaimStatus };

    if (!id || !status) {
      return NextResponse.json(
        { success: false, error: "Claim ID and status are required." },
        { status: 400 }
      );
    }

    if (process.env.DATABASE_URL) {
      try {
        const updatedDb = await prisma.claim.update({
          where: { id },
          data: { status },
        });
        return NextResponse.json({ success: true, claim: updatedDb });
      } catch {
        // Try local store fallback
      }
    }

    const updatedLocal = updateLocalClaimStatus(id, status);
    if (!updatedLocal) {
      return NextResponse.json({ success: false, error: "Claim not found." }, { status: 404 });
    }

    return NextResponse.json({ success: true, claim: updatedLocal });
  } catch (error) {
    console.error("PATCH /api/claims error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update claim status." },
      { status: 500 }
    );
  }
}
