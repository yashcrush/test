import { Router } from 'express';
import { joinAsVolunteer, joinEvent, leaveEvent, organizerDashboard } from '../controllers/participationController.js';
import { protect } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import { eventParamsValidator } from '../validations/eventValidation.js';
import { joinEventValidator, organizerDashboardQueryValidator } from '../validations/participationValidation.js';

const router = Router();

router.post('/events/:id/join', protect, validate(eventParamsValidator, 'params'), validate(joinEventValidator, 'body'), joinEvent);
router.post('/events/:id/volunteer', protect, validate(eventParamsValidator, 'params'), joinAsVolunteer);
router.delete('/events/:id/leave', protect, validate(eventParamsValidator, 'params'), leaveEvent);
router.get('/organizer/dashboard', protect, validate(organizerDashboardQueryValidator, 'query'), organizerDashboard);

export default router;
