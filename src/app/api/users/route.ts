import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { message: "Internal Server Error", success: false },
    { status: 500 }
  );
}
