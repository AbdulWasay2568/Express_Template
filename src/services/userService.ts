import prisma from '../utils/database';
import { CreateUserRequest, UpdateUserRequest, PaginationParams } from '../types';
import { User, Post } from '@prisma/client';

export class UserService {
  async createUser(data: CreateUserRequest): Promise<User> {
    return await prisma.user.create({
      data,
    });
  }

  async getUserById(id: string): Promise<User | null> {
    return await prisma.user.findUnique({
      where: { id },
      include: {
        posts: {
          select: {
            id: true,
            title: true,
            published: true,
            createdAt: true,
          },
        },
      },
    });
  }

  async getAllUsers(params: PaginationParams = {}): Promise<{
    users: User[];
    total: number;
  }> {
    const { page = 1, limit = 10 } = params;
    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          posts: {
            select: {
              id: true,
              title: true,
              published: true,
            },
          },
        },
      }),
      prisma.user.count(),
    ]);

    return { users, total };
  }

  async updateUser(id: string, data: UpdateUserRequest): Promise<User> {
    return await prisma.user.update({
      where: { id },
      data,
    });
  }

  async deleteUser(id: string): Promise<User> {
    return await prisma.user.delete({
      where: { id },
    });
  }

  async getUserByEmail(email: string): Promise<User | null> {
    return await prisma.user.findUnique({
      where: { email },
    });
  }
}
