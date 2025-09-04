import { Request, Response, NextFunction } from 'express';
import { sendError } from '../utils/response';

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateRequired = (fields: string[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const missingFields: string[] = [];

    fields.forEach(field => {
      if (!req.body[field] || req.body[field].toString().trim() === '') {
        missingFields.push(field);
      }
    });

    if (missingFields.length > 0) {
      sendError(res, `Missing required fields: ${missingFields.join(', ')}`, 400);
      return;
    }

    next();
  };
};

export const validateEmailFormat = (req: Request, res: Response, next: NextFunction): void => {
  const { email } = req.body;
  
  if (email && !validateEmail(email)) {
    sendError(res, 'Invalid email format', 400);
    return;
  }

  next();
};
