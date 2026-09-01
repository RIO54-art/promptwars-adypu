import { NextRequest, NextResponse } from "next/server";
import { CensusSubmissionSchema } from "@/lib/validation/censusSchema";
import { queries } from "@/lib/db/queries";
import { verifySessionToken } from "@/lib/auth/session";

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "local";
    const token = req.cookies.get("session_token")?.value;
    const session = token ? await verifySessionToken(token) : null;
    const userId = session?.userId || "anon_citizen_" + Date.now().toString(36);

    const body = await req.json();
    const parsed = CensusSubmissionSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed on census submission", details: parsed.error.format() },
        { status: 400 }
      );
    }

    const receipt = queries.createCensusSubmission(userId, parsed.data);
    queries.logAuditEvent("CENSUS_SUBMISSION_COMPLETED", userId, ip, {
      referenceCode: receipt.referenceCode,
      hash: receipt.submissionHash,
    });

    return NextResponse.json({
      success: true,
      message: "Census questionnaire successfully submitted and verified.",
      receipt,
    });
  } catch (error) {
    console.error("Submission error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred during submission." },
      { status: 500 }
    );
  }
}
