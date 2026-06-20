import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { request } from '../services/api'

export default function Team() {
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)
  const [inviteEmail, setInviteEmail] = useState('')
  const [inviting, setInviting] = useState(false)
  const [msg, setMsg] = useState('')

  const fetchMembers = () => {
    request('/api/team')
      .then((d) => setMembers(d.members))
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchMembers() }, [])

  const handleInvite = async (e) => {
    e.preventDefault()
    setInviting(true)
    setMsg('')
    try {
      const data = await request('/api/team/invite', {
        method: 'POST',
        body: JSON.stringify({ email: inviteEmail }),
      })
      setMsg(data.message)
      setInviteEmail('')
    } catch (err) {
      setMsg(err.message)
    }
    setInviting(false)
    setTimeout(() => setMsg(''), 4000)
  }

  return (
    <div>
      <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">Team</h1>
      <p className="text-gray-500 mb-8">Manage your team members and invitations.</p>

      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div
          className="bg-white rounded-xl border border-gray-100 p-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Team Members ({members.length})</h2>

          {loading ? (
            <p className="text-gray-400 text-sm">Loading...</p>
          ) : members.length === 0 ? (
            <p className="text-gray-400 text-sm">No team members yet.</p>
          ) : (
            <div className="space-y-3">
              {members.map((m, i) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-sm">
                    {m.name[0].toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900">{m.name}</p>
                    <p className="text-xs text-gray-400">{m.email}</p>
                  </div>
                  <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full capitalize">
                    {m.role}
                  </span>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        <motion.div
          className="bg-white rounded-xl border border-gray-100 p-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Invite Member</h2>
          <form onSubmit={handleInvite} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input
                type="email"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                placeholder="colleague@company.com"
                required
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <button
              type="submit"
              disabled={inviting}
              className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-60 cursor-pointer"
            >
              {inviting ? 'Sending...' : 'Send Invitation'}
            </button>
            {msg && (
              <p className={`text-sm ${msg.includes('sent') || msg.includes('success') ? 'text-green-600' : 'text-red-600'}`}>
                {msg}
              </p>
            )}
          </form>

          <div className="mt-8">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Permissions</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Admin</span>
                <span className="text-gray-400">Full access</span>
              </div>
              <div className="flex justify-between">
                <span>Editor</span>
                <span className="text-gray-400">Manage content</span>
              </div>
              <div className="flex justify-between">
                <span>Viewer</span>
                <span className="text-gray-400">Read-only</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
