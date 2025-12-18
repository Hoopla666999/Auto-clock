const express = require('express');
const router = express.Router();
const { createShift, getShifts } = require('../controllers/shiftController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getShifts);
router.post('/', protect, createShift);

module.exports = router;
