import { Router } from 'express';
import Connection from '../models/Connection.js';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';

const router = Router();
router.post('/:userId', protect, async (req, res) => {
  try {
    if (req.params.userId === req.user.id) return res.status(400).json({ message: 'You cannot connect with yourself' });
    const recipient = await User.findById(req.params.userId);
    if (!recipient) return res.status(404).json({ message: 'User not found' });
    const existing = await Connection.findOne({
      $or: [
        { requester: req.user.id, recipient: req.params.userId },
        { requester: req.params.userId, recipient: req.user.id }
      ]
    });
    if (existing) return res.status(409).json({ message: 'A connection request already exists' });
    const connection = await Connection.create({ requester: req.user.id, recipient: req.params.userId });
    res.status(201).json({ connection });
  } catch (error) { res.status(500).json({ message: error.message }); }
});
router.get('/', protect, async (req, res) => {
  const connections = await Connection.find({ $or: [{ requester: req.user.id }, { recipient: req.user.id }] })
    .populate('requester', 'name role headline').populate('recipient', 'name role headline');
  res.json({ connections });
});
router.patch('/:id', protect, async (req, res) => {
  const connection = await Connection.findById(req.params.id);
  if (!connection) return res.status(404).json({ message: 'Request not found' });
  if (String(connection.recipient) !== req.user.id) return res.status(403).json({ message: 'Only the recipient can respond' });
  if (!['accepted', 'rejected'].includes(req.body.status)) return res.status(400).json({ message: 'Invalid status' });
  connection.status = req.body.status;
  await connection.save();
  res.json({ connection });
});
export default router;
