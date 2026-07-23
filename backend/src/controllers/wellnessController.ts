import { Request, Response } from 'express';
import { prisma } from '../prismaClient';

export const addMoodEntry = async (req: any, res: Response): Promise<void> => {
  try {
    const { moodValue, stressLevel, energyLevel, notes } = req.body;
    const mood = await prisma.moodEntry.create({
      data: {
        userId: req.user.id,
        moodValue,
        stressLevel,
        energyLevel,
        notes
      }
    });
    res.status(201).json(mood);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const getMoodEntries = async (req: any, res: Response): Promise<void> => {
  try {
    const moods = await prisma.moodEntry.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'desc' },
      take: 30
    });
    res.json(moods);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const addHabit = async (req: any, res: Response): Promise<void> => {
  try {
    const { name, description, frequency } = req.body;
    const habit = await prisma.habit.create({
      data: { userId: req.user.id, name, description, frequency }
    });
    res.status(201).json(habit);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const getHabits = async (req: any, res: Response): Promise<void> => {
  try {
    const habits = await prisma.habit.findMany({
      where: { userId: req.user.id },
      include: { logs: true }
    });
    res.json(habits);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};
