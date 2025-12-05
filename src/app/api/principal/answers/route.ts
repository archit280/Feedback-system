import prisma from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const formId = Number(searchParams.get("formId"));



    const answers = await prisma.answer.findMany({
      where: { formId: formId },
      select:{
        id : true , 
        answers : true
      }
    });
    console.log(answers)

    console.log(answers[0].answers[1])

    return NextResponse.json(answers );
  } catch (error) {
    return NextResponse.json({ error: error }, { status: 500 });
  }
}
