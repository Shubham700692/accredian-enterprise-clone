import { NextResponse } from "next/server";

// In-memory store — in production, swap this for a real DB (Postgres, MongoDB, etc.)
const leads: Record<string, unknown>[] = [];

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { name, email, company, teamSize, message } = body;

    if (!name || !email || !company) {
      return NextResponse.json(
        { error: "name, email, and company are required" },
        { status: 400 }
      );
    }

    const lead = {
      id: `lead_${Date.now()}`,
      name,
      email,
      company,
      teamSize: teamSize || null,
      message: message || null,
      createdAt: new Date().toISOString(),
    };

    leads.push(lead);

    console.log("[API] New lead captured:", lead);

    return NextResponse.json({ success: true, id: lead.id }, { status: 201 });
  } catch (err) {
    console.error("[API] Failed to process lead:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET() {
  // Simple read endpoint — useful for verifying submissions during demo
  return NextResponse.json({ leads, total: leads.length });
}
