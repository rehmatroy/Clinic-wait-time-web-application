const express = require('express');
const { getWaitTime } = require('../controllers/waitTimeController');

const router = express.Router();

// GET /api/wait-time/:clinicId
router.get('/:clinicId', getWaitTime);

module.exports = router;
