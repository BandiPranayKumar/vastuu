import { NextRequest, NextResponse } from "next/server";
import { approveClaimOtp, executeHandoverWithOtp } from "@/lib/findnet";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, claimId, otp, staffName } = body;

    if (!claimId) {
      return NextResponse.json(
        { success: false, error: "Claim ID is required" },
        { status: 400 }
      );
    }

    if (action === "APPROVE_PROOF") {
      const claim = await approveClaimOtp(claimId, staffName || "Custodial Officer");
      if (!claim) {
        return NextResponse.json(
          { success: false, error: "Claim not found" },
          { status: 404 }
        );
      }

      return NextResponse.json({
        success: true,
        message: "Proof verified. 6-Digit Handover OTP generated for physical desk release.",
        claim,
      });
    }

    if (action === "VERIFY_OTP_RELEASE") {
      if (!otp) {
        return NextResponse.json(
          { success: false, error: "Claimant OTP is required for physical release" },
          { status: 400 }
        );
      }

      const result = await executeHandoverWithOtp(
        claimId,
        otp,
        staffName || "Custodial Officer"
      );

      if (!result.success) {
        return NextResponse.json(
          { success: false, error: result.error },
          { status: 400 }
        );
      }

      return NextResponse.json({
        success: true,
        message: "Physical handover verified and official Recovery Certificate generated.",
        certificate: result.certificate,
      });
    }

    return NextResponse.json(
      { success: false, error: "Invalid action. Supported: APPROVE_PROOF, VERIFY_OTP_RELEASE" },
      { status: 400 }
    );
  } catch (error) {
    console.error("POST /api/findnet/handover error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to process handover" },
      { status: 500 }
    );
  }
}
