import prisma from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const formId = Number(searchParams.get("formId"));

    const questions = await prisma.feedback.findMany({
      where: { id: formId },
      select:{
        id : true , 
        questions : true
      }
    });

    console.log(questions)

    return NextResponse.json(questions) ;
  } catch (error) {
    return NextResponse.json({ error: error }, { status: 500 });
  }
}
