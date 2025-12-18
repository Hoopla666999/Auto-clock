const express = require('express');
const router = express.Router();
const { getPaycomData } = require('../controllers/paycomController');

router.get('/', getPaycomData);

module.exports = router;
