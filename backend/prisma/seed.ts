import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting seed...');

  const password = await bcrypt.hash('password123', 10);

  const user = await prisma.user.upsert({
    where: { email: 'jane@example.com' },
    update: {},
    create: {
      email: 'jane@example.com',
      password,
      firstName: 'Jane',
      lastName: 'Doe',
      moodEntries: {
        create: [
          { moodValue: 4, stressLevel: 3, energyLevel: 7, notes: 'Feeling good today' },
          { moodValue: 3, stressLevel: 5, energyLevel: 5, notes: 'Average day' },
        ],
      },
      habits: {
        create: [
          { name: 'Drink Water', frequency: 'DAILY' },
          { name: 'Meditate', frequency: 'DAILY' },
        ],
      },
      therapistProfile: {
        create: {
          specialty: 'Cognitive Behavioral Therapy',
          rating: 4.9,
          availability: '["Monday 10AM", "Wednesday 2PM"]'
        }
      }
    },
  });

  console.log({ user });
  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
