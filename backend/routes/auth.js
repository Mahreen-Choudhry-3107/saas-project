const { Router } = require('express')
const { register, login, getProfile, updateProfile, changePassword } = require('../controllers/authController')
const { registerValidation, loginValidation } = require('../validators/auth')
const authenticate = require('../middleware/auth')

const router = Router()

router.post('/register', registerValidation, register)
router.post('/login', loginValidation, login)
router.get('/profile', authenticate, getProfile)
router.put('/profile', authenticate, updateProfile)
router.put('/password', authenticate, changePassword)

module.exports = router
