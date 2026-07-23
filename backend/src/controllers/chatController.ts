import { Request, Response } from 'express';
import { ChatSession } from '../models/Chat';
import axios from 'axios';

export const getChatHistory = async (req: any, res: Response): Promise<void> => {
  try {
    let session = await ChatSession.findOne({ userId: req.user.id });
    if (!session) {
      session = await ChatSession.create({ userId: req.user.id, messages: [] });
    }
    res.json(session);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const sendMessage = async (req: any, res: Response): Promise<void> => {
  try {
    const { message } = req.body;
    let session = await ChatSession.findOne({ userId: req.user.id });
    if (!session) {
      session = await ChatSession.create({ userId: req.user.id, messages: [] });
    }

    // Add user message
    session.messages.push({ role: 'user', content: message, timestamp: new Date() });
    
    // Call AI Service
    let aiReply = "I'm having trouble connecting right now.";
    try {
      const response = await axios.post('http://localhost:8000/chat', { message, history: session.messages });
      aiReply = response.data.reply;
    } catch (aiError) {
      console.error("AI chat failed", aiError);
    }

    // Add AI message
    session.messages.push({ role: 'ai', content: aiReply, timestamp: new Date() });
    session.updatedAt = new Date();
    await session.save();

    res.json({ reply: aiReply });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};
