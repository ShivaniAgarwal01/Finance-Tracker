const express = require('express');
const router = express.Router();
const {
  getSummary,
  getCategoryBreakdown,
  getMonthlyTrends
} = require('../controllers/analyticsController');
const { protect } = require('../middlewares/authMiddleware');

// ✅ ALL ROUTES MUST HAVE AUTH
router.get('/summary', protect, getSummary);
router.get('/categories', protect, getCategoryBreakdown);
router.get('/trends', protect, getMonthlyTrends);

module.exports = router;