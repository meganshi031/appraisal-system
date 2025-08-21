import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Appraisals from "@/models/Appraisals";

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();

    const appraisal = await Appraisals.create(body);

    return NextResponse.json({ success: true, appraisal }, { status: 201 });
  } catch (err: any) {
    console.error("Error saving appraisal:", err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}


export async function GET() {
  try {
    await connectDB();
    const appraisals = await Appraisals.find({});
    return NextResponse.json(appraisals);
  } catch (error) {
    console.error("❌ Error fetching appraisals:", error);
    return NextResponse.json({ error: "Failed to fetch appraisals" }, { status: 500 });
  }
}
