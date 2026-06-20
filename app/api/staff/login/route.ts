import { NextResponse } from "next/server";
import { verifyStaffCredentials, ensureDatabase } from "@/lib/db";

export async function POST(request: Request) {
  const data = await request.json();
  if (!data.email || !data.password) {
    return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
  }

  await ensureDatabase();

  const user = await verifyStaffCredentials(data.email, data.password);
  if (!user) {
    return NextResponse.json({ error: "Invalid credentials or inactive user." }, { status: 401 });
  }

  return NextResponse.json({ success: true, user: { email: user.email, fullName: user.full_name, role: user.role } });
}
