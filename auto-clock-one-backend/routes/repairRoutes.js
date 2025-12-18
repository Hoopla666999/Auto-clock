const express = require('express');
const router = express.Router();
const { createRepair, getRepairs } = require('../controllers/repairController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getRepairs);
router.post('/', protect, createRepair);

module.exports = router;
