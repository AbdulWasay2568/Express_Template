import { Request, Response, NextFunction } from 'express';
import { PostService } from '../services/postService';
import { sendSuccess, sendError, sendPaginated } from '../utils/response';
import { CreatePostRequest, UpdatePostRequest, PaginationParams } from '../types';

const postService = new PostService();

export class PostController {
  async createPost(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const postData: CreatePostRequest = req.body;
      const post = await postService.createPost(postData);
      sendSuccess(res, post, 'Post created successfully', 201);
    } catch (error) {
      next(error);
    }
  }

  async getPostById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const post = await postService.getPostById(id);
      
      if (!post) {
        sendError(res, 'Post not found', 404);
        return;
      }
      
      sendSuccess(res, post, 'Post retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  async getAllPosts(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const params: PaginationParams = {
        page: parseInt(req.query.page as string) || 1,
        limit: parseInt(req.query.limit as string) || 10,
      };

      const { posts, total } = await postService.getAllPosts(params);
      const totalPages = Math.ceil(total / params.limit!);

      sendPaginated(res, posts, {
        page: params.page!,
        limit: params.limit!,
        total,
        totalPages,
      }, 'Posts retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  async getPostsByAuthor(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { authorId } = req.params;
      const params: PaginationParams = {
        page: parseInt(req.query.page as string) || 1,
        limit: parseInt(req.query.limit as string) || 10,
      };

      const { posts, total } = await postService.getPostsByAuthor(authorId, params);
      const totalPages = Math.ceil(total / params.limit!);

      sendPaginated(res, posts, {
        page: params.page!,
        limit: params.limit!,
        total,
        totalPages,
      }, 'Author posts retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  async getPublishedPosts(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const params: PaginationParams = {
        page: parseInt(req.query.page as string) || 1,
        limit: parseInt(req.query.limit as string) || 10,
      };

      const { posts, total } = await postService.getPublishedPosts(params);
      const totalPages = Math.ceil(total / params.limit!);

      sendPaginated(res, posts, {
        page: params.page!,
        limit: params.limit!,
        total,
        totalPages,
      }, 'Published posts retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  async updatePost(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const updateData: UpdatePostRequest = req.body;
      
      const post = await postService.updatePost(id, updateData);
      sendSuccess(res, post, 'Post updated successfully');
    } catch (error) {
      next(error);
    }
  }

  async deletePost(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      await postService.deletePost(id);
      sendSuccess(res, null, 'Post deleted successfully');
    } catch (error) {
      next(error);
    }
  }
}
