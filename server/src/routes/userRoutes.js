import { Router } from 'express';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';

const router = Router();
router.get('/', protect, async (req, res) => {
  const { q = '', role = '' } = req.query;
  const filter = { _id: { $ne: req.user.id } };
  if (role) filter.role = role;
  if (q) filter.$or = [
    { name: { $regex: q, $options: 'i' } },
    { headline: { $regex: q, $options: 'i' } },
    { skills: { $regex: q, $options: 'i' } }
  ];
  const users = await User.find(filter).select('name role headline skills company education avatar').limit(50);
  res.json({ users });
});

router.patch('/profile', protect, async (req, res) => {
  const allowed = ['headline', 'bio', 'skills', 'education', 'company', 'avatar'];
  const updates = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
  const user = await User.findByIdAndUpdate(req.user.id, updates, { new: true, runValidators: true });
  res.json({ user });
});
export default router;
