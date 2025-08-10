import prisma from '../lib/database';

export const createUser = async (data: { username: string; email: string; passwordHash: string; role: string; }) => {
  return await prisma.user.create({ data });
};

export const getUserById = async (id: number) => {
  return await prisma.user.findUnique({ where: { id } });
};

export const getAllUsers = async () => {
  return await prisma.user.findMany();
};
