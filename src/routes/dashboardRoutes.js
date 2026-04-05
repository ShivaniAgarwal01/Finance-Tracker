const express = require('express');
const {
  getSummary,
  getCategoryBreakdown,
  getMonthlyTrends
} = require('../controllers/dashboardController');

const { protect } = require('../middlewares/authMiddleware');
const { authorizeRoles } = require('../middlewares/roleMiddleware');

const router = express.Router();

// viewer + analyst + admin → allowed
router.get('/summary', protect, authorizeRoles('viewer', 'analyst', 'admin'), getSummary);

router.get('/category', protect, authorizeRoles('analyst', 'admin'), getCategoryBreakdown);

router.get('/trends', protect, authorizeRoles('analyst', 'admin'), getMonthlyTrends);

module.exports = router;