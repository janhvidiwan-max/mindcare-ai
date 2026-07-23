import mongoose, { Document, Schema } from 'mongoose';

export interface IJournal extends Document {
  userId: string;
  title: string;
  content: string;
  sentiment: string;
  emotion: string;
  stressDetected: boolean;
  keywords: string[];
  createdAt: Date;
}

const JournalSchema = new Schema({
  userId: { type: String, required: true },
  title: { type: String, required: true },
  content: { type: String, required: true },
  sentiment: { type: String, default: 'Neutral' },
  emotion: { type: String, default: 'Calm' },
  stressDetected: { type: Boolean, default: false },
  keywords: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
});

export const Journal = mongoose.model<IJournal>('Journal', JournalSchema);
