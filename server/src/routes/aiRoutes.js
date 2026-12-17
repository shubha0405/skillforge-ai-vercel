
import { Router } from 'express';
import mongoose from 'mongoose';
import { GoogleGenAI } from '@google/genai';
import { protect } from '../middleware/auth.js';
import AIConversation from '../models/AIConversation.js';

const router = Router();

const getUserId = (req) => req.user?._id || req.user?.id;

// GET: Load all conversations belonging to logged-in user
router.get('/conversations', protect, async (req, res) => {
  try {
    const userId = getUserId(req);

    const conversations = await AIConversation.find({ user: userId })
      .select('title updatedAt createdAt')
      .sort({ updatedAt: -1 });

    res.json({ conversations });
  } catch (error) {
    console.error('LOAD CONVERSATIONS ERROR:', error);
    res.status(500).json({ message: error.message });
  }
});

// GET: Load messages from one conversation
router.get('/conversations/:id', protect, async (req, res) => {
  try {
    const userId = getUserId(req);
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid conversation ID' });
    }

    const conversation = await AIConversation.findOne({
      _id: id,
      user: userId
    });

    if (!conversation) {
      return res.status(404).json({ message: 'Conversation not found' });
    }

    res.json({ conversation });
  } catch (error) {
    console.error('LOAD CHAT ERROR:', error);
    res.status(500).json({ message: error.message });
  }
});

// POST: Generate AI response and save both messages
router.post('/career-assistant', protect, async (req, res) => {
  try {
    const userId = getUserId(req);
    const prompt = String(req.body.prompt || '').trim();
    const conversationId = req.body.conversationId;

    if (!userId) {
      return res.status(401).json({ message: 'User not authenticated' });
    }

    if (!prompt) {
      return res.status(400).json({ message: 'Prompt is required' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        message: 'Gemini API key is missing'
      });
    }

    let conversation;

    if (conversationId) {
      if (!mongoose.Types.ObjectId.isValid(conversationId)) {
        return res.status(400).json({
          message: 'Invalid conversation ID'
        });
      }

      conversation = await AIConversation.findOne({
        _id: conversationId,
        user: userId
      });

      if (!conversation) {
        return res.status(404).json({
          message: 'Conversation not found'
        });
      }
    } else {
      conversation = new AIConversation({
        user: userId,
        title: prompt.slice(0, 60),
        messages: []
      });
    }

    const history = conversation.messages.slice(-20).map(message => ({
      role: message.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: message.content }]
    }));

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: [
        {
          role: 'user',
          parts: [{
            text: `You are SkillForge AI, an expert career mentor.
Help students with placements, Java, DSA, SQL, resumes,
interviews and career planning. Give practical, clear answers.`
          }]
        },
        ...history,
        {
          role: 'user',
          parts: [{ text: prompt }]
        }
      ]
    });

    const answer = response.text;

    if (!answer) {
      throw new Error('Gemini returned an empty response');
    }

    conversation.messages.push(
      { role: 'user', content: prompt },
      { role: 'assistant', content: answer }
    );

    await conversation.save();

    res.json({
      answer,
      conversationId: conversation._id,
      conversation
    });

  } catch (error) {
    console.error('GEMINI / CHAT HISTORY ERROR:', error);

    res.status(500).json({
      message: 'AI request failed',
      detail: error.message
    });
  }
});

// DELETE: Delete a conversation owned by the logged-in user
router.delete('/conversations/:id', protect, async (req, res) => {
  try {
    const userId = getUserId(req);
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid conversation ID' });
    }

    const deleted = await AIConversation.findOneAndDelete({
      _id: id,
      user: userId
    });

    if (!deleted) {
      return res.status(404).json({ message: 'Conversation not found' });
    }

    res.json({ message: 'Conversation deleted successfully' });
  } catch (error) {
    console.error('DELETE CONVERSATION ERROR:', error);
    res.status(500).json({ message: error.message });
  }
});

export default router;



