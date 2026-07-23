import { Request, Response } from 'express';
import { Journal } from '../models/Journal';
import axios from 'axios';

// Call FastAPI for analysis
const analyzeContent = async (text: string) => {
  try {
    const res = await axios.post('http://localhost:8000/analyze/journal', { text });
    return res.data;
  } catch (error) {
    console.error("AI Analysis failed:", error);
    return { sentiment: 'Neutral', emotion: 'Calm', stress_detected: false, summary_keywords: [] };
  }
};

export const createJournal = async (req: any, res: Response): Promise<void> => {
  try {
    const { title, content } = req.body;
    
    // Analyze content with AI Service
    const analysis = await analyzeContent(content);

    const journal = await Journal.create({
      userId: req.user.id,
      title,
      content,
      sentiment: analysis.sentiment,
      emotion: analysis.emotion,
      stressDetected: analysis.stress_detected,
      keywords: analysis.summary_keywords
    });

    res.status(201).json(journal);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const getJournals = async (req: any, res: Response): Promise<void> => {
  try {
    const journals = await Journal.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(journals);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};
