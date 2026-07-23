import mongoose from 'mongoose';

const MONGO_URI = process.env.MONGO_URI || 'mongodb://mindcare_mongo_user:mindcare_mongo_password@localhost:27017/mindcare_db?authSource=admin';

export const connectMongo = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};
