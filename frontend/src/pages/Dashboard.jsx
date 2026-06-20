import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { getProfile } from '../services/api'

const stats = [
  { label: 'Total Revenue', value: '$12,430', change: '+14%', up: true },
  { label: 'Active Users', value: '2,380', change: '+8%', up: true },
  { label: 'Subscribers', value: '1,210', change: '-3%', up: false },
  { label: 'Avg. Session', value: '4m 32s', change: '+12%', up: true },
]

const recentActivity = [
  { action: 'New user registered', user: 'alice@example.com', time: '2 min ago' },
  { action: 'Subscription upgraded', user: 'bob@company.com', time: '15 min ago' },
  { action: 'Team member invited', user: 'charlie@team.com', time: '1 hour ago' },
  { action: 'Payment received', user: 'dave@startup.io', time: '3 hours ago' },
  { action: 'New integration connected', user: 'eve@tech.dev', time: '5 hours ago' },
]

export default function Dashboard() {
  const { user } = useAuth()
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    getProfile().then((d) => setProfile(d.user)).catch(() => {})
  }, [])

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">
          Welcome back, {profile?.name || user?.name || 'User'}
        </h1>
        <p className="mt-1 text-gray-500">Here is what is happening with your platform today.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="bg-white rounded-xl border border-gray-100 p-5"
          >
            <p className="text-sm text-gray-500">{stat.label}</p>
            <div className="mt-1 flex items-end justify-between">
              <span className="text-2xl font-bold text-gray-900">{stat.value}</span>
              <span className={`text-sm font-medium ${stat.up ? 'text-green-600' : 'text-red-500'}`}>
                {stat.change}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div
          className="bg-white rounded-xl border border-gray-100 p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-start gap-3 pb-3 border-b border-gray-50 last:border-0 last:pb-0">
                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 text-xs font-bold shrink-0">
                  {item.user[0].toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-700">{item.action}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{item.user} &middot; {item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="bg-white rounded-xl border border-gray-100 p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Overview</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Account Status</span>
              <span className="text-sm font-medium text-green-600 bg-green-50 px-2.5 py-0.5 rounded-full">Active</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Current Plan</span>
              <span className="text-sm font-medium text-gray-900">Professional</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Team Members</span>
              <span className="text-sm font-medium text-gray-900">3 / 25</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Storage Used</span>
              <span className="text-sm font-medium text-gray-900">12.4 GB / 100 GB</span>
            </div>
            <div className="mt-4 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full w-[12.4%] bg-indigo-600 rounded-full" />
            </div>
            <p className="text-xs text-gray-400">Storage utilization</p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
