import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient({ url: "file:../dev.db" });

async function main() {
  const users = await prisma.user.findMany();
  console.log(users);
}
main().catch(console.error);
