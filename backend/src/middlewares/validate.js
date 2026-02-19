import { ZodError } from 'zod';

export const validate = (schema, property = 'body') => (req, res, next) => {
  try {
    req[property] = schema.parse(req[property]);
    next();
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: error.issues.map((issue) => ({ path: issue.path.join('.'), message: issue.message })),
      });
    }
    return next(error);
  }
};
