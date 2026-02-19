import { Router } from 'express';
import {
  createEvent,
  deleteEvent,
  getEventParticipants,
  getEvents,
  getMyEvents,
  getSingleEvent,
  updateEvent,
} from '../controllers/eventController.js';
import { protect } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import { createEventValidator, eventParamsValidator, getEventQueryValidator, updateEventValidator } from '../validations/eventValidation.js';

const router = Router();

router.get('/', validate(getEventQueryValidator, 'query'), getEvents);
router.get('/my/list', protect, getMyEvents);
router.get('/:id', validate(eventParamsValidator, 'params'), getSingleEvent);
router.post('/', protect, validate(createEventValidator, 'body'), createEvent);
router.patch('/:id', protect, validate(eventParamsValidator, 'params'), validate(updateEventValidator, 'body'), updateEvent);
router.delete('/:id', protect, validate(eventParamsValidator, 'params'), deleteEvent);
router.get('/:id/participants', protect, validate(eventParamsValidator, 'params'), getEventParticipants);

export default router;
