import mongoose from 'mongoose';
import { PARTICIPATION_ROLES, PARTICIPATION_STATUS } from '../utils/constants.js';

const participationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
    role: { type: String, enum: PARTICIPATION_ROLES, default: 'ATTENDEE' },
    status: { type: String, enum: PARTICIPATION_STATUS, default: 'ACTIVE' },
    joinedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

participationSchema.index({ userId: 1, eventId: 1 }, { unique: true });

export const Participation = mongoose.model('Participation', participationSchema);
