const { Router } = require('express')
const { submitContact, getAllContacts } = require('../controllers/contactController')
const { contactValidation } = require('../validators/contact')
const authenticate = require('../middleware/auth')

const router = Router()

router.post('/', contactValidation, submitContact)
router.get('/', authenticate, getAllContacts)

module.exports = router
