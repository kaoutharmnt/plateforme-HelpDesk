import 'dotenv/config';
import bcrypt from 'bcrypt';
import mongoose from 'mongoose';
import { connectDB } from './config/database.js';
import { User } from './models/User.js';

async function seedAdmin() {
  try {
    await connectDB();

    const email = process.env.ADMIN_EMAIL || 'admin@helpdesk.local';
    const plainPassword = process.env.ADMIN_PASSWORD || 'Admin123!';

    const existing = await User.findOne({ email });
    if (existing) {
      console.log(`Admin déjà existant : ${existing.email}`);
      return;
    }

    const passwordHash = await bcrypt.hash(plainPassword, 10);
    const admin = await User.create({
      name: 'Administrateur',
      email,
      password: passwordHash,
      role: 'ADMIN',
    });

    console.log(`Admin créé : ${admin.email} (${admin._id})`);
  } finally {
    await mongoose.disconnect();
  }
}

seedAdmin().catch((err) => {
  console.error(err);
  process.exit(1);
});