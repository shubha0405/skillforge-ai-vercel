import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
  role: {
    type: String,
    enum: ['student', 'recruiter', 'professional', 'mentor', 'expert'],
    default: 'student'
  },
  headline: { type: String, default: '' },
  bio: { type: String, default: '' },
  skills: [{ type: String }],
  education: { type: String, default: '' },
  company: { type: String, default: '' },
  avatar: { type: String, default: '' },
  isOnline: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model('User', userSchema);
