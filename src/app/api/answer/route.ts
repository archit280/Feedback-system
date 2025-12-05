import prisma from "@/lib/db";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { answers, formId } = await req.json();
    const cookie = cookies();

    const studentId = Number((await cookie).get("details")?.value)

    if (!studentId) {
      return NextResponse.json(
        { message: "Student ID not found in cookies" },
        { status: 400 }
      );
    }

    const newAnswer = await prisma.answer.create({
      data: {
        answers,
        formId,
        studentId,
      },
    });

    return NextResponse.json(
      {
        message: "Answer submitted successfully",
        data: newAnswer,
      },
      { status: 200 }
    );

  } catch (error) {
    return NextResponse.json(
      { message: "Failed to submit answer", error },
      { status: 500 }
    );
  }
}
