const { validationResult } = require('express-validator')
const { getDB, saveDB } = require('../config/db')

function submitContact(req, res, next) {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() })
    }

    const { name, email, subject, message } = req.body
    const db = getDB()

    db.run('INSERT INTO contacts (name, email, subject, message) VALUES (?, ?, ?, ?)', [name, email, subject || '', message])
    saveDB()

    res.status(201).json({
      success: true,
      message: 'Message sent successfully. We will get back to you soon.',
    })
  } catch (err) {
    next(err)
  }
}

function getAllContacts(req, res, next) {
  try {
    const db = getDB()
    const result = db.exec('SELECT id, name, email, subject, message, createdAt FROM contacts ORDER BY createdAt DESC')

    const contacts = []
    if (result.length > 0) {
      for (const row of result[0].values) {
        contacts.push({
          id: row[0],
          name: row[1],
          email: row[2],
          subject: row[3],
          message: row[4],
          createdAt: row[5],
        })
      }
    }

    res.json({ success: true, count: contacts.length, contacts })
  } catch (err) {
    next(err)
  }
}

module.exports = { submitContact, getAllContacts }
