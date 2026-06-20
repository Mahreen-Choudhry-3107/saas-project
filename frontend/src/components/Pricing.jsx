import { useState } from 'react'
import { motion } from 'framer-motion'
import { subscribe } from '../services/api'

const plans = [
  {
    name: 'Starter',
    price: '$29',
    period: '/month',
    description: 'Perfect for small teams getting started.',
    features: ['Up to 5 team members', '10 GB storage', 'Basic analytics', 'Email support', 'API access'],
    cta: 'Start Free Trial',
    popular: false,
    planKey: 'starter',
  },
  {
    name: 'Professional',
    price: '$79',
    period: '/month',
    description: 'Best for growing businesses.',
    features: ['Up to 25 team members', '100 GB storage', 'Advanced analytics', 'Priority support', 'API access', 'Custom integrations', 'SSO'],
    cta: 'Start Free Trial',
    popular: true,
    planKey: 'professional',
  },
  {
    name: 'Enterprise',
    price: '$199',
    period: '/month',
    description: 'For large organizations with advanced needs.',
    features: ['Unlimited team members', '1 TB storage', 'Real-time analytics', 'Dedicated support', 'API access', 'Custom integrations', 'SSO', 'SLA guarantee'],
    cta: 'Contact Sales',
    popular: false,
    planKey: 'enterprise',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: 'easeOut' } },
}

const featureVariants = {
  hidden: { opacity: 0, x: -15 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.4 + i * 0.05, duration: 0.3 },
  }),
}

export default function Pricing() {
  const [emailInput, setEmailInput] = useState('')
  const [selected, setSelected] = useState(null)
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')

  const handleSelect = async (planKey) => {
    if (!emailInput) {
      setSelected(planKey)
      return
    }

    setStatus('loading')
    setMessage('')

    try {
      const data = await subscribe(emailInput, planKey)
      setStatus('success')
      setMessage(`${planKey} trial started! ${data.message}`)
    } catch (err) {
      setStatus('error')
      setMessage(err.message)
    }

    setTimeout(() => {
      setStatus('idle')
      setMessage('')
      setSelected(null)
    }, 5000)
  }

  return (
    <section id="pricing" className="py-20 md:py-28 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            No hidden fees. Scale up or down at any time.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={cardVariants}
              whileHover={{
                y: plan.popular ? -8 : -4,
                boxShadow: '0 30px 60px rgba(79,70,229,0.12)',
              }}
              className={`relative rounded-2xl p-8 border-2 transition-colors ${
                plan.popular
                  ? 'border-indigo-600 bg-white shadow-xl shadow-indigo-100'
                  : 'border-gray-100 bg-white hover:border-indigo-200'
              }`}
            >
              {plan.popular && (
                <motion.span
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-semibold px-4 py-1 rounded-full"
                >
                  Most Popular
                </motion.span>
              )}
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{plan.name}</h3>
                <div className="mt-4 flex items-baseline">
                  <motion.span
                    className="text-4xl font-bold text-gray-900"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                  >
                    {plan.price}
                  </motion.span>
                  <span className="ml-1 text-gray-500">{plan.period}</span>
                </div>
                <p className="mt-2 text-sm text-gray-500">{plan.description}</p>
              </div>
              <ul className="mt-6 space-y-3">
                {plan.features.map((feature, i) => (
                  <motion.li
                    key={feature}
                    custom={i}
                    variants={featureVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="flex items-start gap-3 text-sm text-gray-600"
                  >
                    <motion.svg
                      className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      whileHover={{ scale: 1.3, rotate: 5 }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </motion.svg>
                    {feature}
                  </motion.li>
                ))}
              </ul>

              {selected === plan.planKey && !emailInput && (
                <div className="mt-4">
                  <input
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500 mb-2"
                  />
                  <button
                    onClick={() => handleSelect(plan.planKey)}
                    disabled={status === 'loading'}
                    className="w-full bg-indigo-600 text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {status === 'loading' ? 'Processing...' : 'Confirm'}
                  </button>
                </div>
              )}

              {selected !== plan.planKey && (
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleSelect(plan.planKey)}
                  className={`mt-8 w-full py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                    plan.popular
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                      : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {plan.cta}
                </motion.button>
              )}
            </motion.div>
          ))}
        </motion.div>

        {message && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`text-center mt-8 text-sm ${status === 'success' ? 'text-green-600' : 'text-red-600'}`}
          >
            {message}
          </motion.p>
        )}
      </div>
    </section>
  )
}
