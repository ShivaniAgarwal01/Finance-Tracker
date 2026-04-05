const express = require('express');
const {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
} = require('../controllers/recordController');

const { protect } = require('../middlewares/authMiddleware');
const { authorizeRoles } = require('../middlewares/roleMiddleware');
const { body } = require('express-validator');


const router = express.Router();

// CREATE → only admin
// router.post('/', protect, authorizeRoles('admin'), createRecord);
router.post(
  '/',
  protect,
  authorizeRoles('admin'),
  [
    body('amount').isNumeric().withMessage('Amount must be a number'),
    body('type').isIn(['income', 'expense']).withMessage('Invalid type'),
    body('category').notEmpty().withMessage('Category required'),
  ],
  createRecord
);

/**
 * @swagger
 * /api/records:
 *   get:
 *     summary: Get all records
 *     description: Fetch all financial records with filters and pagination
 *     security:
 *         - bearerAuth: []
 *     responses:
 *       200:
 *         description: Success
 */

// GET → analyst + admin
router.get('/', protect, authorizeRoles('analyst', 'admin'), getRecords);

// UPDATE → admin
router.put('/:id', protect, authorizeRoles('admin'), updateRecord);

// DELETE → admin
router.delete('/:id', protect, authorizeRoles('admin'), deleteRecord);

module.exports = router;