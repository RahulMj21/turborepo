import { db, users } from "@repo/db";
import { NextRequest, NextResponse } from "next/server";

export const GET = async () => {
  try {
    const allUsers = await db.select().from(users);
    return NextResponse.json(
      { message: "Success", data: allUsers },
      { status: 200 }
    );
  } catch (error: any) {
    console.log("error================================>", error);
    return NextResponse.json(
      { message: `Error : ${error.message}` },
      { status: 500 }
    );
  }
};

export const POST = async (req: NextRequest) => {
  try {
    const body = await req.json();

    const user = await db.insert(users).values(body).returning();
    return NextResponse.json(
      { message: "Success", data: user },
      { status: 200 }
    );
  } catch (error: any) {
    console.log("error================================>", error);
    return NextResponse.json(
      { message: `Error : ${error.message}` },
      { status: 500 }
    );
  }
};
