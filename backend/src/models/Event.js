import mongoose from 'mongoose';
import { EVENT_CATEGORIES, LOCATION_TYPES, EVENT_STATES } from '../utils/constants.js';

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    category: { type: String, enum: EVENT_CATEGORIES, required: true },
    locationType: { type: String, enum: LOCATION_TYPES, required: true },
    locationDetails: { type: String, required: true, trim: true },
    joinLink: { type: String, trim: true, default: '' },
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },
    capacity: { type: Number, required: true, min: 1 },
    state: { type: String, enum: EVENT_STATES, default: 'DRAFT' },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

export const Event = mongoose.model('Event', eventSchema);
