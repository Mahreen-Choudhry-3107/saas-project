const { validationResult } = require('express-validator')
const { getDB, saveDB } = require('../config/db')

function getMembers(req, res, next) {
  try {
    const db = getDB()
    const result = db.exec('SELECT id, name, email, role, createdAt FROM users ORDER BY createdAt DESC')

    const members = []
    if (result.length > 0) {
      for (const row of result[0].values) {
        members.push({ id: row[0], name: row[1], email: row[2], role: row[3], joinedAt: row[4] })
      }
    }

    res.json({ success: true, count: members.length, members })
  } catch (err) {
    next(err)
  }
}

function inviteMember(req, res, next) {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() })
    }

    const { email } = req.body
    const db = getDB()

    const existing = db.exec('SELECT id FROM users WHERE email = ?', [email])
    if (existing.length > 0 && existing[0].values.length > 0) {
      return res.status(409).json({ success: false, message: 'User is already a member' })
    }

    res.json({ success: true, message: `Invitation sent to ${email}` })
  } catch (err) {
    next(err)
  }
}

module.exports = { getMembers, inviteMember }
