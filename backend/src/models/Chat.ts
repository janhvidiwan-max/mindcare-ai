import mongoose, { Document, Schema } from 'mongoose';

export interface IMessage {
  role: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

export interface IChatSession extends Document {
  userId: string;
  messages: IMessage[];
  updatedAt: Date;
}

const ChatSessionSchema = new Schema({
  userId: { type: String, required: true, unique: true },
  messages: [
    {
      role: { type: String, enum: ['user', 'ai'], required: true },
      content: { type: String, required: true },
      timestamp: { type: Date, default: Date.now }
    }
  ],
  updatedAt: { type: Date, default: Date.now }
});

export const ChatSession = mongoose.model<IChatSession>('ChatSession', ChatSessionSchema);
