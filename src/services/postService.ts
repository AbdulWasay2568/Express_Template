import prisma from '../utils/database';
import { CreatePostRequest, UpdatePostRequest, PaginationParams } from '../types';
import { Post, User } from '@prisma/client';

export class PostService {
  async createPost(data: CreatePostRequest): Promise<Post> {
    return await prisma.post.create({
      data,
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
            createdAt: true,
            updatedAt: true,
          },
        },
      },
    });
  }

  async getPostById(id: string): Promise<Post & { author: User } | null> {
    return await prisma.post.findUnique({
      where: { id },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
            createdAt: true,
            updatedAt: true,
          },
        },
      },
    });
  }

  async getAllPosts(params: PaginationParams = {}): Promise<{
    posts: (Post & { author: { id: string; name: string | null; email: string } })[];
    total: number;
  }> {
    const { page = 1, limit = 10 } = params;
    const skip = (page - 1) * limit;

    const [posts, total] = await Promise.all([
      prisma.post.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          author: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
      }),
      prisma.post.count(),
    ]);

    return { posts, total };
  }

  async getPostsByAuthor(authorId: string, params: PaginationParams = {}): Promise<{
    posts: (Post & { author: { id: string; name: string | null; email: string } })[];
    total: number;
  }> {
    const { page = 1, limit = 10 } = params;
    const skip = (page - 1) * limit;

    const [posts, total] = await Promise.all([
      prisma.post.findMany({
        where: { authorId },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          author: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
      }),
      prisma.post.count({ where: { authorId } }),
    ]);

    return { posts, total };
  }

  async updatePost(id: string, data: UpdatePostRequest): Promise<Post> {
    return await prisma.post.update({
      where: { id },
      data,
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async deletePost(id: string): Promise<Post> {
    return await prisma.post.delete({
      where: { id },
    });
  }

  async getPublishedPosts(params: PaginationParams = {}): Promise<{
    posts: (Post & { author: { id: string; name: string | null; email: string } })[];
    total: number;
  }> {
    const { page = 1, limit = 10 } = params;
    const skip = (page - 1) * limit;

    const [posts, total] = await Promise.all([
      prisma.post.findMany({
        where: { published: true },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          author: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
      }),
      prisma.post.count({ where: { published: true } }),
    ]);

    return { posts, total };
  }
}
