import { Request, Response, NextFunction } from 'express';
import { Prisma } from '@prisma/client';
import { sendError } from '../utils/response';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error('Error:', err);

  // Prisma errors
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      sendError(res, 'A record with this value already exists', 409, err.message);
      return;
    }
    if (err.code === 'P2025') {
      sendError(res, 'Record not found', 404, err.message);
      return;
    }
    sendError(res, 'Database error', 500, err.message);
    return;
  }

  if (err instanceof Prisma.PrismaClientValidationError) {
    sendError(res, 'Invalid data provided', 400, err.message);
    return;
  }

  // Default error
  sendError(res, 'Internal Server Error', 500, err.message);
};
