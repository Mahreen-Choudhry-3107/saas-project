const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { validationResult } = require('express-validator')
const { getDB, saveDB } = require('../config/db')

function generateToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  )
}

async function register(req, res, next) {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() })
    }

    const { name, email, password } = req.body
    const db = getDB()

    const existing = db.exec('SELECT id FROM users WHERE email = ?', [email])
    if (existing.length > 0 && existing[0].values.length > 0) {
      return res.status(409).json({ success: false, message: 'Email already registered' })
    }

    const salt = await bcrypt.genSalt(12)
    const hashedPassword = await bcrypt.hash(password, salt)

    db.run('INSERT INTO users (name, email, password) VALUES (?, ?, ?)', [name, email, hashedPassword])
    saveDB()

    const result = db.exec('SELECT * FROM users WHERE email = ?', [email])
    const user = {
      id: result[0].values[0][0],
      name: result[0].values[0][1],
      email: result[0].values[0][2],
      role: result[0].values[0][4],
      createdAt: result[0].values[0][5],
    }

    const token = generateToken(user)

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    })
  } catch (err) {
    next(err)
  }
}

async function login(req, res, next) {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() })
    }

    const { email, password } = req.body
    const db = getDB()

    const result = db.exec('SELECT * FROM users WHERE email = ?', [email])
    if (result.length === 0 || result[0].values.length === 0) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' })
    }

    const row = result[0].values[0]
    const user = {
      id: row[0],
      name: row[1],
      email: row[2],
      password: row[3],
      role: row[4],
    }

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' })
    }

    const token = generateToken(user)

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    })
  } catch (err) {
    next(err)
  }
}

function getProfile(req, res, next) {
  try {
    const db = getDB()
    const result = db.exec('SELECT id, name, email, role, createdAt FROM users WHERE id = ?', [req.user.id])

    if (result.length === 0 || result[0].values.length === 0) {
      return res.status(404).json({ success: false, message: 'User not found' })
    }

    const row = result[0].values[0]
    const user = {
      id: row[0],
      name: row[1],
      email: row[2],
      role: row[3],
      createdAt: row[4],
    }

    res.json({ success: true, user })
  } catch (err) {
    next(err)
  }
}

function updateProfile(req, res, next) {
  try {
    const { name } = req.body
    if (!name || name.trim().length < 2) {
      return res.status(400).json({ success: false, message: 'Name must be at least 2 characters' })
    }

    const db = getDB()
    db.run('UPDATE users SET name = ?, updatedAt = datetime(\'now\') WHERE id = ?', [name.trim(), req.user.id])
    saveDB()

    const result = db.exec('SELECT id, name, email, role, createdAt FROM users WHERE id = ?', [req.user.id])
    const row = result[0].values[0]
    const user = { id: row[0], name: row[1], email: row[2], role: row[3], createdAt: row[4] }

    res.json({ success: true, message: 'Profile updated', user })
  } catch (err) {
    next(err)
  }
}

async function changePassword(req, res, next) {
  try {
    const { currentPassword, newPassword } = req.body
    if (!newPassword || newPassword.length < 6) {
      return res.status(400).json({ success: false, message: 'New password must be at least 6 characters' })
    }

    const db = getDB()
    const result = db.exec('SELECT password FROM users WHERE id = ?', [req.user.id])
    if (result.length === 0 || result[0].values.length === 0) {
      return res.status(404).json({ success: false, message: 'User not found' })
    }

    const isMatch = await bcrypt.compare(currentPassword, result[0].values[0][0])
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Current password is incorrect' })
    }

    const salt = await bcrypt.genSalt(12)
    const hashed = await bcrypt.hash(newPassword, salt)
    db.run('UPDATE users SET password = ?, updatedAt = datetime(\'now\') WHERE id = ?', [hashed, req.user.id])
    saveDB()

    res.json({ success: true, message: 'Password changed successfully' })
  } catch (err) {
    next(err)
  }
}

module.exports = { register, login, getProfile, updateProfile, changePassword }
