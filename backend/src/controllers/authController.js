import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const createToken = (userId) => jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });

export const register = asyncHandler(async (req, res) => {
  const existing = await User.findOne({
    $or: [{ email: req.body.email.toLowerCase() }, { username: req.body.username.toLowerCase() }],
  });
  if (existing) {
    throw new ApiError(409, 'User already exists');
  }

  const password = await bcrypt.hash(req.body.password, 10);
  const user = await User.create({ ...req.body, password, email: req.body.email.toLowerCase(), username: req.body.username.toLowerCase() });

  const token = createToken(user._id);
  res.status(201).json({
    message: 'Registered successfully',
    token,
    user: { id: user._id, name: user.name, username: user.username, email: user.email, profileImage: user.profileImage },
  });
});

export const login = asyncHandler(async (req, res) => {
  const user = await User.findOne({ email: req.body.email.toLowerCase() });
  if (!user) {
    throw new ApiError(401, 'Invalid credentials');
  }

  const isMatch = await bcrypt.compare(req.body.password, user.password);
  if (!isMatch) {
    throw new ApiError(401, 'Invalid credentials');
  }

  const token = createToken(user._id);
  res.status(200).json({
    message: 'Login successful',
    token,
    user: { id: user._id, name: user.name, username: user.username, email: user.email, profileImage: user.profileImage },
  });
});

export const me = asyncHandler(async (req, res) => {
  res.status(200).json({ user: req.user });
});
