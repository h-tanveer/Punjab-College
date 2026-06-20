import { NextResponse } from "next/server";
import { getConnection, ensureDatabase } from "@/lib/db";

export async function POST(request: Request) {
  const data = await request.json();

  if (!data.fullName || !data.email || !data.phone || !data.desiredProgram || !data.intake) {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }

  await ensureDatabase();

  const connection = await getConnection();
  try {
    const [result] = await connection.execute(
      `INSERT INTO admissions (full_name, email, phone, desired_program, intake, address)
       VALUES (?, ?, ?, ?, ?, ?);`,
      [data.fullName, data.email, data.phone, data.desiredProgram, data.intake, data.address || null]
    );
    return NextResponse.json({ success: true, id: (result as any).insertId });
  } catch (error) {
    return NextResponse.json({ error: "Unable to save admission request." }, { status: 500 });
  } finally {
    await connection.end();
  }
}
