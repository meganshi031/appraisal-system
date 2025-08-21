// app/api/appraisals/[employeeId]/route.ts
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Appraisal from "@/models/Appraisals";

export async function GET(
  req: Request,
  { params }: { params: { employeeId: string } }
) {
  try {
    await connectDB();
    const { employeeId } = params;

    const appraisal = await Appraisal.findOne({ employeeId });

    if (!appraisal) {
      return NextResponse.json({ message: "No record found" }, { status: 404 });
    }

    return NextResponse.json(appraisal);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
