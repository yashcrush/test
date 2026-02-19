import { Event } from '../models/Event.js';
import { Participation } from '../models/Participation.js';
import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const activeParticipantCount = async (eventId) => Participation.countDocuments({ eventId, status: 'ACTIVE', role: { $ne: 'ORGANIZER' } });

export const joinEvent = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) throw new ApiError(404, 'Event not found');

  const existing = await Participation.findOne({ userId: req.user._id, eventId: req.params.id });
  if (existing && existing.status !== 'LEFT') throw new ApiError(409, 'Already joined this event');

  const activeCount = await activeParticipantCount(req.params.id);
  const status = activeCount >= event.capacity ? 'WAITLISTED' : 'ACTIVE';

  const participation = existing
    ? await Participation.findByIdAndUpdate(existing._id, { role: req.body.role, status, joinedAt: new Date() }, { new: true })
    : await Participation.create({ userId: req.user._id, eventId: req.params.id, role: req.body.role, status });

  res.status(201).json({ message: status === 'ACTIVE' ? 'Joined event' : 'Added to waitlist', participation });
});

export const leaveEvent = asyncHandler(async (req, res) => {
  const participation = await Participation.findOne({ userId: req.user._id, eventId: req.params.id, status: { $ne: 'LEFT' } });
  if (!participation) throw new ApiError(404, 'Participation not found');
  if (participation.role === 'ORGANIZER') throw new ApiError(400, 'Organizer cannot leave own event');

  participation.status = 'LEFT';
  await participation.save();

  const oldestWaitlisted = await Participation.findOne({ eventId: req.params.id, status: 'WAITLISTED' }).sort({ joinedAt: 1 });
  if (oldestWaitlisted) {
    oldestWaitlisted.status = 'ACTIVE';
    await oldestWaitlisted.save();
  }

  res.status(200).json({ message: 'Left event successfully' });
});

export const joinAsVolunteer = asyncHandler(async (req, res) => {
  req.body.role = 'VOLUNTEER';
  return joinEvent(req, res);
});

export const organizerDashboard = asyncHandler(async (req, res) => {
  const { page, limit } = req.query;
  const events = await Event.find({ createdBy: req.user._id })
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);

  const eventIds = events.map((event) => event._id);
  const [stats, total] = await Promise.all([
    Participation.aggregate([
      { $match: { eventId: { $in: eventIds } } },
      { $group: { _id: { eventId: '$eventId', status: '$status' }, count: { $sum: 1 } } },
    ]),
    Event.countDocuments({ createdBy: req.user._id }),
  ]);

  res.status(200).json({ events, stats, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } });
});
