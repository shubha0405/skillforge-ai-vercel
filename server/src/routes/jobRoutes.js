import { Router } from 'express';
import Job from '../models/Job.js';
import { protect } from '../middleware/auth.js';

const router = Router();
router.get('/', protect, async (req, res) => {
  const jobs = await Job.find().populate('postedBy', 'name company role').sort({ createdAt: -1 });
  res.json({ jobs });
});
router.post('/', protect, async (req, res) => {
  if (!['recruiter', 'professional', 'expert'].includes(req.user.role))
    return res.status(403).json({ message: 'Only recruiters and approved professionals can post opportunities' });
  const { title, company, description, type, location, skills } = req.body;
  if (!title || !company || !description) return res.status(400).json({ message: 'Title, company and description are required' });
  const job = await Job.create({ title, company, description, type, location, skills, postedBy: req.user.id });
  res.status(201).json({ job });
});
export default router;
