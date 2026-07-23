import express from 'express';
import { protect } from '../middlewares/authMiddleware';
import { addMoodEntry, getMoodEntries, addHabit, getHabits } from '../controllers/wellnessController';

const router = express.Router();

router.use(protect); // All wellness routes require auth

router.route('/mood')
  .post(addMoodEntry)
  .get(getMoodEntries);

router.route('/habits')
  .post(addHabit)
  .get(getHabits);

export default router;
