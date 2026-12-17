import { Router } from 'express';
import Chat from '../models/Chat.js';
import Connection from '../models/Connection.js';
import { protect } from '../middleware/auth.js';

const router = Router();
router.get('/', protect, async (req, res) => {
  const chats = await Chat.find({ participants: req.user.id })
    .populate('participants', 'name role avatar').sort({ lastMessageAt: -1 });
  res.json({ chats });
});
router.post('/direct/:userId', protect, async (req, res) => {
  const otherId = req.params.userId;
  const connected = await Connection.findOne({
    status: 'accepted',
    $or: [{ requester: req.user.id, recipient: otherId }, { requester: otherId, recipient: req.user.id }]
  });
  if (!connected) return res.status(403).json({ message: 'You must be connected before starting a chat' });
  let chat = await Chat.findOne({ isGroup: false, participants: { $all: [req.user.id, otherId], $size: 2 } });
  if (!chat) chat = await Chat.create({ participants: [req.user.id, otherId] });
  res.json({ chat });
});
router.get('/:id/messages', protect, async (req, res) => {
  const chat = await Chat.findOne({ _id: req.params.id, participants: req.user.id })
    .populate('messages.sender', 'name role');
  if (!chat) return res.status(404).json({ message: 'Chat not found' });
  res.json({ messages: chat.messages });
});
router.post('/:id/messages', protect, async (req, res) => {
  const chat = await Chat.findOne({ _id: req.params.id, participants: req.user.id });
  if (!chat) return res.status(404).json({ message: 'Chat not found' });
  const text = String(req.body.text || '').trim();
  if (!text) return res.status(400).json({ message: 'Message cannot be empty' });
  chat.messages.push({ sender: req.user.id, text });
  chat.lastMessageAt = new Date();
  await chat.save();
  const message = chat.messages[chat.messages.length - 1];
  res.status(201).json({ message });
});
export default router;
