
import mongoose from 'mongoose';

const aiMessageSchema = new mongoose.Schema({
  role: {
    type: String,
    enum: ['user', 'assistant'],
    required: true
  },
  content: {
    type: String,
    required: true,
    trim: true
  }
}, { timestamps: true });

const aiConversationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  title: {
    type: String,
    default: 'New conversation'
  },
  messages: [aiMessageSchema]
}, { timestamps: true });

export default mongoose.model(
  'AIConversation',
  aiConversationSchema
);
