import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('password123', 10);

  const users = [
    { email: 'admin@test.com', name: 'Admin User', role: 'ADMIN' },
    { email: 'recruiter@test.com', name: 'Recruiter User', role: 'RECRUITER' },
    { email: 'candidate@test.com', name: 'Candidate User', role: 'CANDIDATE' },
  ];

  for (const u of users) {
    const exists = await prisma.user.findUnique({ where: { email: u.email } });
    if (!exists) {
      const created = await prisma.user.create({
        data: {
          email: u.email,
          name: u.name,
          password,
          role: u.role,
        }
      });
      if (u.role === 'CANDIDATE') {
        await prisma.profile.create({ data: { userId: created.id } });
      }
      console.log(`Created ${u.role}: ${u.email}`);
    } else {
      console.log(`${u.role} already exists: ${u.email}`);
    }
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
