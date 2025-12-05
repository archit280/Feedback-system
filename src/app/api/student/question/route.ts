// import prisma from "@/lib/db";
// import { cookies } from "next/headers";
// import { NextResponse } from "next/server";

import prisma from "@/lib/db";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

// export async function GET(req: Request) {
//   try {
//     const { searchParams } = new URL(req.url);
//     const id = searchParams.get("id");
//     const userId = (await cookies()).get("details");

//     const idInAnswe = await prisma.answer.findMany({
//       where: { studentId: Number(userId) },
//       select : {
//         studentId : true
//       }
//     });

//     if (idInAnswe) {
//       return NextResponse.json({message : "all ready submited form"})
//     }

//     if (id) {
//       const form = await prisma.feedback.findUnique({
//         where: { id: Number(id) },
//         select: {
//           id: true,
//           questions: true,
//         },
//       });

//       return NextResponse.json(form);
//     }

//     const forms = await prisma.feedback.findMany({
//       select: {
//         id: true,
//         title: true,
//         questions: true,
//       },
//     });

//     return NextResponse.json(forms);
//   } catch (error) {
//     console.error(error);
//     return NextResponse.json(
//       { error: "Failed to load questions" },
//       { status: 500 }
//     );
//   }
// }

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    const userId = (await cookies()).get("details")?.value;

    const idInAnswer = await prisma.answer.findFirst({
      where: { 
        studentId: Number(userId),
        formId: Number(id)
      }
    });

    if (idInAnswer) {
      return NextResponse.json({ 
        message: "already submitted form" 
      });
    }

    if (id) {
      const form = await prisma.feedback.findUnique({
        where: { id: Number(id) },
        select: {
          id: true,
          title: true,
          questions: true,
        },
      });

      return NextResponse.json(form);
    }

    const forms = await prisma.feedback.findMany({
      select: {
        id: true,
        title: true,
        questions: true,
      },
    });

    return NextResponse.json(forms);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to load questions" },
      { status: 500 }
    );
  }
}
