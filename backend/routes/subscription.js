const { Router } = require('express')
const { subscribe, getAllSubscriptions, getSubscription, updateSubscription } = require('../controllers/subscriptionController')
const authenticate = require('../middleware/auth')
const { body } = require('express-validator')

const router = Router()

const subscribeValidation = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email'),
  body('plan')
    .optional()
    .trim()
    .isIn(['free', 'starter', 'professional', 'enterprise']).withMessage('Invalid plan'),
]

router.post('/', subscribeValidation, subscribe)
router.get('/', authenticate, getAllSubscriptions)
router.get('/:email', authenticate, getSubscription)
router.put('/:email', authenticate, updateSubscription)

module.exports = router
