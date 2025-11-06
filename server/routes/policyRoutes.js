const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  getPolicies,
  getPolicy,
  createPolicy,
  updatePolicy,
  deletePolicy
} = require('../controllers/policyController');
const { protect } = require('../middleware/auth');

// Validation middleware
const policyValidation = [
  body('policyType').notEmpty().withMessage('Policy type is required'),
  body('policyName').notEmpty().withMessage('Policy name is required'),
  body('coverageAmount').isNumeric().withMessage('Coverage amount must be a number'),
  body('premium').isNumeric().withMessage('Premium must be a number'),
  body('startDate').isDate().withMessage('Please provide a valid start date'),
  body('endDate').isDate().withMessage('Please provide a valid end date')
];

// All routes require authentication
router.use(protect);

// Routes
router.route('/')
  .get(getPolicies)
  .post(policyValidation, createPolicy);

router.route('/:id')
  .get(getPolicy)
  .put(updatePolicy)
  .delete(deletePolicy);

module.exports = router;
