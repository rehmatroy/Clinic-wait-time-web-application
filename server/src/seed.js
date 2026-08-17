/**
 * Seeds the database with sample clinics covering every acceptance-test
 * scenario, so the app is immediately testable end-to-end.
 *
 * Usage: npm run seed
 */
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Clinic = require('./models/Clinic');

const ALL_DAY_HOURS = { open: '00:00', close: '23:59' };
const NEVER_OPEN = null;

async function seed() {
  await connectDB();

  await Clinic.deleteMany({});

  const clinics = await Clinic.insertMany([
    {
      name: 'Open Clinic - 25 Minute Wait (Test 1)',
      timezone: 'UTC',
      operatingHours: {
        sunday: ALL_DAY_HOURS,
        monday: ALL_DAY_HOURS,
        tuesday: ALL_DAY_HOURS,
        wednesday: ALL_DAY_HOURS,
        thursday: ALL_DAY_HOURS,
        friday: ALL_DAY_HOURS,
        saturday: ALL_DAY_HOURS,
      },
      currentWaitMinutes: 25,
      lastUpdated: new Date(),
    },
    {
      name: 'Closed Clinic (Test 3)',
      timezone: 'UTC',
      operatingHours: {
        sunday: NEVER_OPEN,
        monday: NEVER_OPEN,
        tuesday: NEVER_OPEN,
        wednesday: NEVER_OPEN,
        thursday: NEVER_OPEN,
        friday: NEVER_OPEN,
        saturday: NEVER_OPEN,
      },
      currentWaitMinutes: 10,
      lastUpdated: new Date(),
    },
    {
      name: 'Open Clinic - No Data (Test 4)',
      timezone: 'UTC',
      operatingHours: {
        sunday: ALL_DAY_HOURS,
        monday: ALL_DAY_HOURS,
        tuesday: ALL_DAY_HOURS,
        wednesday: ALL_DAY_HOURS,
        thursday: ALL_DAY_HOURS,
        friday: ALL_DAY_HOURS,
        saturday: ALL_DAY_HOURS,
      },
      currentWaitMinutes: null,
      lastUpdated: null,
    },
    {
      name: 'Open Clinic - Zero Wait (Test 5)',
      timezone: 'UTC',
      operatingHours: {
        sunday: ALL_DAY_HOURS,
        monday: ALL_DAY_HOURS,
        tuesday: ALL_DAY_HOURS,
        wednesday: ALL_DAY_HOURS,
        thursday: ALL_DAY_HOURS,
        friday: ALL_DAY_HOURS,
        saturday: ALL_DAY_HOURS,
      },
      currentWaitMinutes: 0,
      lastUpdated: new Date(),
    },
  ]);

  console.log('Seeded clinics:');
  clinics.forEach((c) => console.log(`  ${c.name} -> _id: ${c._id}`));
  console.log('\nUse one of these _id values as :clinicId when testing the API or set it in client/.env');

  await mongoose.connection.close();
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seeding failed:', err);
  process.exit(1);
});
