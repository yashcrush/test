import mongoose from 'mongoose';
import { Event } from '../models/Event.js';
import { Participation } from '../models/Participation.js';
import { Review } from '../models/Review.js';
import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const createReview = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) throw new ApiError(404, 'Event not found');
  if (event.state !== 'COMPLETED') throw new ApiError(400, 'Reviews are allowed only for completed events');

  const participation = await Participation.findOne({ userId: req.user._id, eventId: req.params.id, role: 'ATTENDEE', status: { $ne: 'LEFT' } });
  if (!participation) throw new ApiError(403, 'Only attendees can review events');

  const existing = await Review.findOne({ userId: req.user._id, eventId: req.params.id });
  if (existing) throw new ApiError(409, 'You already reviewed this event');

  const review = await Review.create({ ...req.body, userId: req.user._id, eventId: req.params.id });
  res.status(201).json({ message: 'Review submitted', review });
});

export const getEventReviews = asyncHandler(async (req, res) => {
  const eventId = new mongoose.Types.ObjectId(req.params.id);
  const [reviews, aggregate] = await Promise.all([
    Review.find({ eventId }).populate('userId', 'name username profileImage').sort({ createdAt: -1 }),
    Review.aggregate([
      { $match: { eventId } },
      { $group: { _id: '$eventId', avgRating: { $avg: '$rating' }, count: { $sum: 1 } } },
    ]),
  ]);

  res.status(200).json({ reviews, summary: aggregate[0] || { avgRating: 0, count: 0 } });
});

export const getPendingReviews = asyncHandler(async (req, res) => {
  const completedEvents = await Participation.aggregate([
    { $match: { userId: new mongoose.Types.ObjectId(req.user._id), role: 'ATTENDEE', status: { $ne: 'LEFT' } } },
    {
      $lookup: {
        from: 'events',
        localField: 'eventId',
        foreignField: '_id',
        as: 'event',
        pipeline: [{ $match: { state: 'COMPLETED' } }],
      },
    },
    { $unwind: '$event' },
    {
      $lookup: {
        from: 'reviews',
        let: { eventId: '$eventId', userId: '$userId' },
        pipeline: [{ $match: { $expr: { $and: [{ $eq: ['$eventId', '$$eventId'] }, { $eq: ['$userId', '$$userId'] }] } } }],
        as: 'existingReview',
      },
    },
    { $match: { existingReview: { $size: 0 } } },
    { $project: { event: 1, joinedAt: 1 } },
  ]);

  res.status(200).json({ pendingReviews: completedEvents });
});
