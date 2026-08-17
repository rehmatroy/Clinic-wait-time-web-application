const mongoose = require('mongoose');

/**
 * Represents a single day's operating hours.
 * If a day is closed, store `null` for that day's entry on the parent document
 * instead of an object, so it's unambiguous.
 */
const daySchema = new mongoose.Schema(
  {
    open: { type: String, required: true },  // "HH:mm" 24-hour format, e.g. "09:00"
    close: { type: String, required: true }, // "HH:mm" 24-hour format, e.g. "17:00"
  },
  { _id: false }
);

const clinicSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  // IANA timezone name used to correctly evaluate "is it currently open"
  // regardless of where the server is deployed. e.g. "America/New_York"
  timezone: {
    type: String,
    required: true,
    default: 'UTC',
  },
  // One entry per day of the week. `null` means the clinic is closed all day.
  operatingHours: {
    monday: { type: daySchema, default: null },
    tuesday: { type: daySchema, default: null },
    wednesday: { type: daySchema, default: null },
    thursday: { type: daySchema, default: null },
    friday: { type: daySchema, default: null },
    saturday: { type: daySchema, default: null },
    sunday: { type: daySchema, default: null },
  },
  // Current estimated wait time in minutes.
  // `null` explicitly means "no data available" (distinct from 0).
  currentWaitMinutes: {
    type: Number,
    default: null,
    min: 0,
  },
  // Timestamp of when currentWaitMinutes was last updated.
  lastUpdated: {
    type: Date,
    default: null,
  },
});

module.exports = mongoose.model('Clinic', clinicSchema);
