import crypto from "crypto";
import mysql from "mysql2/promise";

export const dbConfig = {
  host: "sql12.freesqldatabase.com",
  user: "sql12831033",
  password: "VCIV4YHI4k",
  database: "sql12831033",
  port: 3306,
};

export function hashPassword(password: string) {
  return crypto.createHmac("sha256", "punjab-college-secret").update(password).digest("hex");
}

export async function getConnection() {
  return mysql.createConnection(dbConfig);
}

export async function ensureDatabase() {
  const connection = await getConnection();
  try {
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS admissions (
        id INT AUTO_INCREMENT PRIMARY KEY,
        full_name VARCHAR(150) NOT NULL,
        email VARCHAR(150) NOT NULL,
        phone VARCHAR(50) NOT NULL,
        desired_program VARCHAR(50) NOT NULL,
        intake VARCHAR(50) NOT NULL,
        address VARCHAR(250),
        status VARCHAR(30) NOT NULL DEFAULT 'pending',
        submission_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await connection.execute(`
      CREATE TABLE IF NOT EXISTS staff_users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(150) NOT NULL UNIQUE,
        password_hash VARCHAR(128) NOT NULL,
        full_name VARCHAR(150) NOT NULL,
        role VARCHAR(80) NOT NULL,
        status VARCHAR(30) NOT NULL DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    const defaultPassword = hashPassword("Admin@123");
    await connection.execute(
      `INSERT IGNORE INTO staff_users (email, password_hash, full_name, role, status)
       VALUES (?, ?, ?, ?, ?);`,
      ["admissions@punjabcollege.edu.pk", defaultPassword, "Admissions Officer", "admissions", "active"]
    );
  } finally {
    await connection.end();
  }
}

export async function verifyStaffCredentials(email: string, password: string) {
  const connection = await getConnection();
  try {
    const [rows] = await connection.execute(
      `SELECT id, email, password_hash, full_name, role, status FROM staff_users WHERE email = ? LIMIT 1;`,
      [email]
    );
    const users = rows as Array<{ password_hash: string; status: string }>;
    const user = users[0];
    if (!user || user.status !== "active") {
      return null;
    }

    const hashedPassword = hashPassword(password);
    if (hashedPassword !== user.password_hash) {
      return null;
    }

    return user;
  } finally {
    await connection.end();
  }
}
