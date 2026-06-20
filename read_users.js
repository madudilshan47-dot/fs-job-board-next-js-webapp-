import { createClient } from '@libsql/client';
import bcrypt from 'bcryptjs';

const libsql = createClient({
  url: 'file:./dev.db',
});

async function main() {
  const pass = await bcrypt.hash('admin123', 10);
  await libsql.execute({
    sql: 'INSERT INTO User (id, email, password, name, role, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?)',
    args: ['admin1', 'admin@example.com', pass, 'Admin Account', 'ADMIN', new Date().toISOString(), new Date().toISOString()]
  });
  console.log("Admin created");
}

main().catch(console.error);
