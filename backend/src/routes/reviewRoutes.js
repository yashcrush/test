import { Router } from 'express';
import { createReview, getEventReviews, getPendingReviews } from '../controllers/reviewController.js';
import { protect } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import { eventParamsValidator } from '../validations/eventValidation.js';
import { createReviewValidator } from '../validations/reviewValidation.js';

const router = Router();

router.post('/events/:id/reviews', protect, validate(eventParamsValidator, 'params'), validate(createReviewValidator, 'body'), createReview);
router.get('/events/:id/reviews', validate(eventParamsValidator, 'params'), getEventReviews);
router.get('/reviews/pending', protect, getPendingReviews);

export default router;
