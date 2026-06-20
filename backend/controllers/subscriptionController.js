const { validationResult } = require('express-validator')
const { getDB, saveDB } = require('../config/db')

function subscribe(req, res, next) {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() })
    }

    const { email, plan } = req.body
    const db = getDB()

    const existing = db.exec('SELECT id FROM subscriptions WHERE email = ?', [email])
    if (existing.length > 0 && existing[0].values.length > 0) {
      return res.status(409).json({ success: false, message: 'Email already subscribed' })
    }

    db.run('INSERT INTO subscriptions (email, plan) VALUES (?, ?)', [email, plan || 'free'])
    saveDB()

    res.status(201).json({
      success: true,
      message: 'Subscription successful',
    })
  } catch (err) {
    next(err)
  }
}

function getAllSubscriptions(req, res, next) {
  try {
    const db = getDB()
    const result = db.exec('SELECT id, email, plan, status, createdAt FROM subscriptions ORDER BY createdAt DESC')

    const subscriptions = []
    if (result.length > 0) {
      for (const row of result[0].values) {
        subscriptions.push({
          id: row[0],
          email: row[1],
          plan: row[2],
          status: row[3],
          createdAt: row[4],
        })
      }
    }

    res.json({ success: true, count: subscriptions.length, subscriptions })
  } catch (err) {
    next(err)
  }
}

function getSubscription(req, res, next) {
  try {
    const { email } = req.params
    const db = getDB()
    const result = db.exec('SELECT id, email, plan, status, createdAt FROM subscriptions WHERE email = ?', [email])

    if (result.length === 0 || result[0].values.length === 0) {
      return res.status(404).json({ success: false, message: 'No subscription found for this email' })
    }

    const row = result[0].values[0]
    const subscription = { id: row[0], email: row[1], plan: row[2], status: row[3], createdAt: row[4] }

    res.json({ success: true, subscription })
  } catch (err) {
    next(err)
  }
}

function updateSubscription(req, res, next) {
  try {
    const { email } = req.params
    const { plan } = req.body

    if (!plan || !['free', 'starter', 'professional', 'enterprise'].includes(plan)) {
      return res.status(400).json({ success: false, message: 'Invalid plan' })
    }

    const db = getDB()
    db.run('UPDATE subscriptions SET plan = ? WHERE email = ?', [plan, email])
    saveDB()

    res.json({ success: true, message: `Plan updated to ${plan}` })
  } catch (err) {
    next(err)
  }
}

module.exports = { subscribe, getAllSubscriptions, getSubscription, updateSubscription }
