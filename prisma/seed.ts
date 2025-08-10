import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
  await prisma.users.createMany({
    data: [
      { username: 'admin', email: 'admin@example.com', password_hash: '$2b$10$...', role: 'Admin' },
      { username: 'manager', email: 'manager@example.com', password_hash: '$2b$10$...', role: 'Manager' },
      { username: 'employee', email: 'employee@example.com', password_hash: '$2b$10$...', role: 'Employee' }
    ]
  });
  console.log('Seed data has been inserted');
}
main().catch(e => console.error(e)).finally(async () => { await prisma.$disconnect(); });