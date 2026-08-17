const Clinic = require('../models/Clinic');

const DAY_NAMES = [
  'sunday',
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
];

/**
 * Determines whether the clinic is currently open based on its stored
 * weekly operating hours and timezone, evaluated against the current
 * real-world time. This is computed on every request rather than stored,
 * so it can never go "stale".
 */
function isClinicOpenNow(clinic) {
  const now = new Date();

  // Get the current day-of-week and "HH:mm" time *in the clinic's timezone*,
  // not the server's local timezone.
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: clinic.timezone || 'UTC',
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekday = parts.find((p) => p.type === 'weekday').value.toLowerCase();
  let hour = parts.find((p) => p.type === 'hour').value;
  const minute = parts.find((p) => p.type === 'minute').value;

  // Intl can return "24" for midnight hour in some environments; normalize to "00".
  if (hour === '24') hour = '00';
  const currentTime = `${hour}:${minute}`;

  const todayHours = clinic.operatingHours ? clinic.operatingHours[weekday] : null;

  if (!todayHours || !todayHours.open || !todayHours.close) {
    return false; // No hours defined for today = closed.
  }

  // Simple same-day string comparison works because "HH:mm" is zero-padded
  // and lexicographic order matches chronological order.
  return currentTime >= todayHours.open && currentTime < todayHours.close;
}

/**
 * GET /api/wait-time/:clinicId
 * Returns the clinic's name, derived open/closed status, and current
 * wait time (or null if unavailable).
 */
async function getWaitTime(req, res, next) {
  try {
    const { clinicId } = req.params;

    const clinic = await Clinic.findById(clinicId);

    if (!clinic) {
      return res.status(404).json({
        error: 'Clinic not found.',
      });
    }

    const open = isClinicOpenNow(clinic);

    let clinicStatus;
    if (!open) {
      clinicStatus = 'closed';
    } else if (clinic.currentWaitMinutes === null || clinic.currentWaitMinutes === undefined) {
      clinicStatus = 'no-data';
    } else {
      clinicStatus = 'open';
    }

    return res.status(200).json({
      clinicName: clinic.name,
      clinicStatus, // "open" | "closed" | "no-data"
      waitMinutes: clinicStatus === 'open' ? clinic.currentWaitMinutes : null,
      asOf: clinic.lastUpdated,
    });
  } catch (error) {
    // Handles malformed clinicId (CastError) and any unexpected DB errors
    // by delegating to the centralized error handler.
    next(error);
  }
}

module.exports = { getWaitTime, isClinicOpenNow };
