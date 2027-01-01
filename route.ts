import { NextResponse } from "next/server";

// Deliberately fail closed until an authorized registrar/data-provider adapter is configured.
// Do not log, persist, or forward PAN/application identifiers to unapproved services.
export async function POST() {
  return NextResponse.json(
    { status: "integration_unavailable", message: "Live allotment checking is not connected yet. Please try again after an authorized data integration is configured." },
    { status: 501 }
  );
}
