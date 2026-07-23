import express from 'express';
import { protect } from '../middlewares/authMiddleware';
import { createJournal, getJournals } from '../controllers/journalController';

const router = express.Router();

router.use(protect);

router.route('/')
  .post(createJournal)
  .get(getJournals);

export default router;
