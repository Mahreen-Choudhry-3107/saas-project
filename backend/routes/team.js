const { Router } = require('express')
const { getMembers, inviteMember } = require('../controllers/teamController')
const authenticate = require('../middleware/auth')
const { body } = require('express-validator')

const router = Router()

const inviteValidation = [
  body('email').trim().notEmpty().withMessage('Email is required').isEmail().withMessage('Valid email required'),
]

router.get('/', authenticate, getMembers)
router.post('/invite', authenticate, inviteValidation, inviteMember)

module.exports = router
