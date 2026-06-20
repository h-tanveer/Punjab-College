import { NextResponse } from "next/server";
import { getConnection } from "@/lib/db";

export async function GET(request: Request) {
  const connection = await getConnection();
  try {
    const [rows] = await connection.execute(
      `SELECT id, full_name, email, phone, desired_program, intake, address, submission_at 
       FROM admissions ORDER BY submission_at DESC;`
    );
    return NextResponse.json({ success: true, admissions: rows });
  } catch (error) {
    return NextResponse.json({ error: "Unable to fetch admissions." }, { status: 500 });
  } finally {
    await connection.end();
  }
}

export async function PUT(request: Request) {
  const data = await request.json();
  if (!data.id || !data.status) {
    return NextResponse.json({ error: "ID and status are required." }, { status: 400 });
  }

  const connection = await getConnection();
  try {
    await connection.execute(
      `UPDATE admissions SET status = ? WHERE id = ?;`,
      [data.status, data.id]
    );
    return NextResponse.json({ success: true, message: "Admission status updated." });
  } catch (error) {
    return NextResponse.json({ error: "Unable to update admission." }, { status: 500 });
  } finally {
    await connection.end();
  }
}
