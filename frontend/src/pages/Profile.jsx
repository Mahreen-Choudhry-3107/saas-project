import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { getProfile as fetchProfile } from '../services/api'
import { request } from '../services/api'

export default function Profile() {
  const { signin } = useAuth()
  const [profile, setProfile] = useState(null)
  const [name, setName] = useState('')
  const [saving, setSaving] = useState(false)
  const [saveMsg, setSaveMsg] = useState('')

  const [pwForm, setPwForm] = useState({ current: '', newPw: '', confirm: '' })
  const [pwSaving, setPwSaving] = useState(false)
  const [pwMsg, setPwMsg] = useState('')

  useEffect(() => {
    fetchProfile().then((d) => {
      setProfile(d.user)
      setName(d.user.name)
    }).catch(() => {})
  }, [])

  const handleUpdateName = async (e) => {
    e.preventDefault()
    setSaving(true)
    setSaveMsg('')
    try {
      const data = await request('/api/auth/profile', {
        method: 'PUT',
        body: JSON.stringify({ name }),
      })
      setProfile(data.user)
      signin(localStorage.getItem('token'), data.user)
      setSaveMsg('Name updated')
    } catch (err) {
      setSaveMsg(err.message)
    }
    setSaving(false)
    setTimeout(() => setSaveMsg(''), 3000)
  }

  const handleChangePassword = async (e) => {
    e.preventDefault()
    if (pwForm.newPw !== pwForm.confirm) {
      setPwMsg('Passwords do not match')
      return
    }
    setPwSaving(true)
    setPwMsg('')
    try {
      const data = await request('/api/auth/password', {
        method: 'PUT',
        body: JSON.stringify({ currentPassword: pwForm.current, newPassword: pwForm.newPw }),
      })
      setPwMsg(data.message)
      setPwForm({ current: '', newPw: '', confirm: '' })
    } catch (err) {
      setPwMsg(err.message)
    }
    setPwSaving(false)
    setTimeout(() => setPwMsg(''), 3000)
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-8">Profile Settings</h1>

      <motion.div
        className="bg-white rounded-xl border border-gray-100 p-6 mb-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Account Information</h2>

        <div className="mb-4">
          <label className="block text-xs text-gray-500 uppercase tracking-wider mb-1">Email</label>
          <p className="text-sm text-gray-900">{profile?.email || '...'}</p>
        </div>
        <div className="mb-4">
          <label className="block text-xs text-gray-500 uppercase tracking-wider mb-1">Member Since</label>
          <p className="text-sm text-gray-900">
            {profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString() : '...'}
          </p>
        </div>

        <form onSubmit={handleUpdateName} className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <div className="flex gap-3">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              minLength={2}
              className="flex-1 px-4 py-2.5 border border-gray-300 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-60 cursor-pointer"
            >
              {saving ? 'Saving...' : 'Save'}
            </button>
          </div>
          {saveMsg && <p className={`mt-2 text-sm ${saveMsg === 'Name updated' ? 'text-green-600' : 'text-red-600'}`}>{saveMsg}</p>}
        </form>
      </motion.div>

      <motion.div
        className="bg-white rounded-xl border border-gray-100 p-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Change Password</h2>
        <form onSubmit={handleChangePassword} className="space-y-4 max-w-sm">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
            <input
              type="password"
              value={pwForm.current}
              onChange={(e) => setPwForm({ ...pwForm, current: e.target.value })}
              required
              className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
            <input
              type="password"
              value={pwForm.newPw}
              onChange={(e) => setPwForm({ ...pwForm, newPw: e.target.value })}
              required
              minLength={6}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
            <input
              type="password"
              value={pwForm.confirm}
              onChange={(e) => setPwForm({ ...pwForm, confirm: e.target.value })}
              required
              className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <button
            type="submit"
            disabled={pwSaving}
            className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-60 cursor-pointer"
          >
            {pwSaving ? 'Changing...' : 'Change Password'}
          </button>
          {pwMsg && <p className={`text-sm ${pwMsg === 'Password changed successfully' ? 'text-green-600' : 'text-red-600'}`}>{pwMsg}</p>}
        </form>
      </motion.div>
    </div>
  )
}
