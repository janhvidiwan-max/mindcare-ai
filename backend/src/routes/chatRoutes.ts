import express from 'express';
import { protect } from '../middlewares/authMiddleware';
import { getChatHistory, sendMessage } from '../controllers/chatController';

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getChatHistory)
  .post(sendMessage);

export default router;
