import { User } from '../models/User.js';

export async function listUsers() {
  return await User.find().select('-password').sort({ createdAt: -1 });
}

export async function updateUserRole(id, role) {
  return await User.findByIdAndUpdate(
    id,
    { role },
    { new: true, runValidators: true }
  ).select('-password');
}