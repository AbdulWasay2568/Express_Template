import { Router } from 'express';
import { UserController } from '../controllers/userController';
import { validateRequired, validateEmailFormat } from '../middleware/validation';
import { generalLimiter } from '../middleware/rateLimiter';

const router = Router();
const userController = new UserController();

// Apply rate limiting to all user routes
router.use(generalLimiter);

// Create user
router.post(
  '/',
  validateRequired(['email']),
  validateEmailFormat,
  userController.createUser.bind(userController)
);

// Get all users with pagination
router.get('/', userController.getAllUsers.bind(userController));

// Get user by ID
router.get('/:id', userController.getUserById.bind(userController));

// Update user
router.put('/:id', userController.updateUser.bind(userController));

// Delete user
router.delete('/:id', userController.deleteUser.bind(userController));

export default router;
