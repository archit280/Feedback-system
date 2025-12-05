import prisma from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req : NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const semester = Number(searchParams.get("semester"));

    const forms = await prisma.feedback.findMany({
      where: { sem : semester },
    });

    // console.log("forms" , forms)

    return NextResponse.json({ forms });
  } catch (error) {
    return NextResponse.json({ "error": error }, { status: 500 });
  }
  
}
