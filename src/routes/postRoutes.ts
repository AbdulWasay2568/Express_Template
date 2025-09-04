import { Router } from 'express';
import { PostController } from '../controllers/postController';
import { validateRequired } from '../middleware/validation';
import { generalLimiter } from '../middleware/rateLimiter';

const router = Router();
const postController = new PostController();

// Apply rate limiting to all post routes
router.use(generalLimiter);

// Create post
router.post(
  '/',
  validateRequired(['title', 'authorId']),
  postController.createPost.bind(postController)
);

// Get all posts with pagination
router.get('/', postController.getAllPosts.bind(postController));

// Get published posts only
router.get('/published', postController.getPublishedPosts.bind(postController));

// Get posts by author
router.get('/author/:authorId', postController.getPostsByAuthor.bind(postController));

// Get post by ID
router.get('/:id', postController.getPostById.bind(postController));

// Update post
router.put('/:id', postController.updatePost.bind(postController));

// Delete post
router.delete('/:id', postController.deletePost.bind(postController));

export default router;
