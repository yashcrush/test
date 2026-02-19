import mongoose from 'mongoose';
import { Event } from '../models/Event.js';
import { Participation } from '../models/Participation.js';
import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const buildTypeFilter = (type) => {
  const now = new Date();
  switch (type) {
    case 'live':
      return { state: 'LIVE', startTime: { $lte: now }, endTime: { $gte: now } };
    case 'upcoming':
      return { startTime: { $gt: now }, state: { $in: ['REG_OPEN', 'LIVE'] } };
    case 'registration':
      return { state: 'REG_OPEN' };
    case 'past':
      return { endTime: { $lt: now } };
    case 'draft':
      return { state: 'DRAFT' };
    default:
      return {};
  }
};

export const createEvent = asyncHandler(async (req, res) => {
  const event = await Event.create({ ...req.body, createdBy: req.user._id });
  await Participation.create({ userId: req.user._id, eventId: event._id, role: 'ORGANIZER', status: 'ACTIVE' });
  res.status(201).json({ message: 'Event created', event });
});

export const updateEvent = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) throw new ApiError(404, 'Event not found');
  if (event.createdBy.toString() !== req.user._id.toString()) throw new ApiError(403, 'Forbidden');

  Object.assign(event, req.body);
  await event.save();
  res.status(200).json({ message: 'Event updated', event });
});

export const deleteEvent = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) throw new ApiError(404, 'Event not found');
  if (event.createdBy.toString() !== req.user._id.toString()) throw new ApiError(403, 'Forbidden');

  await Promise.all([Event.findByIdAndDelete(req.params.id), Participation.deleteMany({ eventId: req.params.id })]);
  res.status(200).json({ message: 'Event deleted' });
});

export const getEvents = asyncHandler(async (req, res) => {
  const { page, limit, category, type } = req.query;
  const filter = { ...buildTypeFilter(type), ...(category ? { category } : {}) };

  const [events, total] = await Promise.all([
    Event.find(filter)
      .populate('createdBy', 'name username profileImage')
      .sort({ startTime: 1 })
      .skip((page - 1) * limit)
      .limit(limit),
    Event.countDocuments(filter),
  ]);

  res.status(200).json({
    events,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  });
});

export const getSingleEvent = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id).populate('createdBy', 'name username email profileImage');
  if (!event) throw new ApiError(404, 'Event not found');
  res.status(200).json({ event });
});

export const getEventParticipants = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) throw new ApiError(404, 'Event not found');

  const canView = event.createdBy.toString() === req.user._id.toString();
  if (!canView) throw new ApiError(403, 'Only organizer can view participants');

  const participants = await Participation.find({ eventId: req.params.id, status: { $ne: 'LEFT' } }).populate('userId', 'name username email profileImage');
  res.status(200).json({ participants });
});

export const getMyEvents = asyncHandler(async (req, res) => {
  const participations = await Participation.aggregate([
    { $match: { userId: new mongoose.Types.ObjectId(req.user._id), status: { $in: ['ACTIVE', 'WAITLISTED'] } } },
    { $lookup: { from: 'events', localField: 'eventId', foreignField: '_id', as: 'event' } },
    { $unwind: '$event' },
    { $sort: { 'event.startTime': 1 } },
  ]);
  res.status(200).json({ events: participations });
});
