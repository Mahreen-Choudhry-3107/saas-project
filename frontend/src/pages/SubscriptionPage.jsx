import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { request } from '../services/api'

const plans = [
  { key: 'free', name: 'Free', price: '$0', features: ['1 team member', '1 GB storage', 'Basic support'] },
  { key: 'starter', name: 'Starter', price: '$29', features: ['5 team members', '10 GB storage', 'Email support', 'API access'] },
  { key: 'professional', name: 'Professional', price: '$79', features: ['25 team members', '100 GB storage', 'Advanced analytics', 'Priority support', 'API access', 'SSO'] },
  { key: 'enterprise', name: 'Enterprise', price: '$199', features: ['Unlimited members', '1 TB storage', 'Dedicated support', 'Custom integrations', 'SLA'] },
]

export default function SubscriptionPage() {
  const [subscription, setSubscription] = useState(null)
  const [loading, setLoading] = useState(true)
  const [msg, setMsg] = useState('')

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}')
    if (user.email) {
      request(`/api/subscriptions/${user.email}`)
        .then((d) => setSubscription(d.subscription))
        .catch(() => setSubscription({ plan: 'free', status: 'active' }))
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  const handleChangePlan = async (planKey) => {
    const user = JSON.parse(localStorage.getItem('user') || '{}')
    if (!user.email) return

    setMsg('')
    try {
      const data = await request(`/api/subscriptions/${user.email}`, {
        method: 'PUT',
        body: JSON.stringify({ plan: planKey }),
      })
      setMsg(data.message)
      setSubscription((prev) => ({ ...prev, plan: planKey }))
    } catch (err) {
      setMsg(err.message)
    }
    setTimeout(() => setMsg(''), 4000)
  }

  const currentPlan = subscription?.plan || 'free'

  return (
    <div>
      <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">Subscription</h1>
      <p className="text-gray-500 mb-8">Manage your plan and billing.</p>

      {loading ? (
        <p className="text-gray-400">Loading...</p>
      ) : (
        <>
          <div className="mb-6 bg-white rounded-xl border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Current Plan</h2>
            <div className="flex items-center gap-3">
              <span className="text-2xl font-bold text-indigo-600 capitalize">{currentPlan}</span>
              <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
                subscription?.status === 'active' ? 'bg-green-50 text-green-600' : 'bg-yellow-50 text-yellow-600'
              }`}>
                {subscription?.status || 'active'}
              </span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {plans.map((plan) => {
              const isCurrent = currentPlan === plan.key
              return (
                <motion.div
                  key={plan.key}
                  whileHover={{ y: -3 }}
                  className={`rounded-xl border-2 p-5 ${
                    isCurrent
                      ? 'border-indigo-600 bg-indigo-50'
                      : 'border-gray-100 bg-white hover:border-indigo-200'
                  }`}
                >
                  <h3 className="text-lg font-semibold text-gray-900">{plan.name}</h3>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{plan.price}<span className="text-sm font-normal text-gray-500">/mo</span></p>
                  <ul className="mt-3 space-y-1.5">
                    {plan.features.map((f) => (
                      <li key={f} className="text-xs text-gray-600 flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5 text-indigo-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => handleChangePlan(plan.key)}
                    disabled={isCurrent}
                    className={`mt-4 w-full py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-indigo-600 text-white'
                        : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
                    } disabled:opacity-60`}
                  >
                    {isCurrent ? 'Current Plan' : 'Switch'}
                  </button>
                </motion.div>
              )
            })}
          </div>

          {msg && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm text-green-600 bg-green-50 px-4 py-2 rounded-lg inline-block"
            >
              {msg}
            </motion.p>
          )}
        </>
      )}
    </div>
  )
}
