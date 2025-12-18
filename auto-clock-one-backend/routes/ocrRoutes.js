const express = require('express');
const router = express.Router();
const { parseOcr } = require('../controllers/ocrController');

router.post('/parse', parseOcr);

module.exports = router;
