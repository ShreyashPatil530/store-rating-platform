import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash('Admin@123', 10);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@storerate.com' },
    update: {},
    create: {
      email: 'admin@storerate.com',
      name: 'System Administrator Account',
      password: adminPassword,
      role: Role.ADMIN,
      address: 'System HQ, 123 Admin Lane',
    },
  });

  console.log({ admin });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
