import prisma from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { title, description, sem, questions } = await req.json();

    if (isNaN(sem)) {
      return NextResponse.json(
        { message: "Semester must be a number" },
        { status: 400 }
      );
    }

    const feedback = await prisma.feedback.create({
      data: {
        title,
        description,
        sem: Number(sem),
        questions,
      },
    });

    return NextResponse.json({
      message: "Form saved successfully",
      feedback,
    });
  } catch (error) {
    console.log("Dashboard API error:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const forms = await prisma.feedback.findMany({
      select: {
        id: true,
        title: true,
        description: true,
        sem: true,
        questions: true,
        createdAt: true,
      },
    });

    // console.log(forms)

    return NextResponse.json(forms);
  } catch (error) {
    console.log("GET forms error:", error);
    return NextResponse.json(
      { message: "Failed to fetch forms" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { id } = await req.json();
    console.log("id", id);

    await prisma.answer.deleteMany({
      where: { formId: Number(id) },
    });

    await prisma.feedback.delete({
      where: { id: Number(id) },
    });

    return NextResponse.json(
      { message: "delete successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.log("delete error:", error);
    return NextResponse.json({ message: "delete failed" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const { id, title, description, sem, questions } = await req.json();

    const updatedform = await prisma.feedback.update({
      where: { id: Number(id) },
      data: {
        title,
        description,
        sem: Number(sem),
        questions,
      },
    });

    return NextResponse.json({
      message: "form updated successfully",
      feedback: updatedform,
    });
  } catch (error) {
    console.log("error:-", error);
    return NextResponse.json(
      { message: "failed to update form" },
      { status: 500 }
    );
  }
}
