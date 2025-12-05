import prisma from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (email === "archit@gmail.com" && password === "archit123") {
      const response = NextResponse.json({
        message: "Admin login successfully",
        role: "ADMIN",
      });

      response.cookies.set("details", "admin");

      response.cookies.set("role", "ADMIN");

      return response;
    }

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return NextResponse.json({ message: "User not found" });
    }

    if (user.password !== password) {
      return NextResponse.json({ message: "Invalid password" });
    }

    const response = NextResponse.json({
      message: `${user.fullname} login successfully as a ${user.role}`,
      role: user.role,
    });

    response.cookies.set("details", String(user.id));

    response.cookies.set("role", String(user.role));

    return response;
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "Failed to login", error },
      { status: 500 }
    );
  }
}
