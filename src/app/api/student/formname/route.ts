import prisma from "@/lib/db";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

// export async function GET() {
//   try {
//     const studentId = (await cookies()).get("details")?.value;

//     if (!studentId) {
//       return NextResponse.json(
//         { error: "Student ID missing" },
//         { status: 400 }
//       );
//     }

//     const student = await prisma.user.findUnique({
//       where: { id: Number(studentId) },
//     });

//     // console.log("student" , student)

//     if (!student) {
//       return NextResponse.json({ error: "Student not found" }, { status: 404 });
//     }

//     const sameSemForms = await prisma.feedback.findMany({
//       where: { sem: Number(student.sem) },
//       select: {
//         id: true,
//         title: true,
//         questions: true,
//       },
//     });

//     return NextResponse.json(sameSemForms);
//   } catch (error) {
//     console.error(error);
//     return NextResponse.json(
//       { error: "Failed to load forms." },
//       { status: 500 }
//     );
//   }
// }

export async function GET() {
  
  try {
    const studentId = (await cookies()).get("details")?.value;

    if (!studentId)
      return NextResponse.json({ error: "Missing ID" }, { status: 400 });

    const student = await prisma.user.findUnique({
      where: { id: Number(studentId) },
      select: { sem: true },
    });

    if (!student)
      return NextResponse.json({ error: "Not found" }, { status: 404 });

    const forms = await prisma.feedback.findMany({
      where: { sem: Number(student.sem) },
      select: {
        id: true,
        title: true,
        questions: true,
      },
    });

    return NextResponse.json(forms);
  } catch (error) {
    return NextResponse.json({ error: "Failed." }, { status: 500 });
  }
}
