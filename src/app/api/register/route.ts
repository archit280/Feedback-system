import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const { fullname, email, password, role, sem } = await request.json();

    const user = await prisma.user.create({
      data: { fullname, email, password, role, sem },
    });

    return NextResponse.json({ message: "User registered successfully", user });
  } catch (err: any) {
    return NextResponse.json(
      { message: "Error while registering", error: err.message },
      { status: 500 }
    );
  }
}
