const express = require('express');
const router = express.Router();
const basicAuth = require('../middleware/basicAuth');
const { getAllLogs } = require('../controllers/logController');

// Apply basic auth to all routes
router.use(basicAuth);

router.get('/', getAllLogs);

module.exports = router;