import prisma from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req : NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const formId = Number(searchParams.get("formId"));

    const students = await prisma.answer.findMany({
      where: { formId },
      include: {
        student: true, 
      },
    });

    return NextResponse.json({
      students: students.map((s) => s.student),
    });
  } catch (error) {
    return NextResponse.json({ "error": error }, { status: 500 });
  }
}
