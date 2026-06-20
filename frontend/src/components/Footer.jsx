import { useState } from 'react'
import { motion } from 'framer-motion'
import { subscribe } from '../services/api'

const footerLinks = {
  Product: ['Features', 'Pricing', 'Integrations', 'Changelog'],
  Company: ['About', 'Blog', 'Careers', 'Press'],
  Resources: ['Documentation', 'API Reference', 'Community', 'Status'],
  Legal: ['Privacy', 'Terms', 'Security', 'Cookies'],
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
}

const colVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

const linkVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.1 + i * 0.03, duration: 0.3 },
  }),
}

export default function Footer() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')

  const handleNewsletter = async (e) => {
    e.preventDefault()
    setStatus('loading')

    try {
      const data = await subscribe(email)
      setStatus('success')
      setMessage('Subscribed! Check your inbox.')
      setEmail('')
    } catch (err) {
      setStatus('error')
      setMessage(err.message)
    }

    setTimeout(() => {
      setStatus('idle')
      setMessage('')
    }, 4000)
  }

  return (
    <motion.footer
      className="bg-gray-900 text-gray-300"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          <motion.div className="lg:col-span-1" variants={colVariants}>
            <motion.div className="flex items-center gap-2" whileHover={{ scale: 1.02 }}>
              <motion.div
                className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center"
                whileHover={{ rotate: 15 }}
              >
                <span className="text-white font-bold text-sm">S</span>
              </motion.div>
              <span className="text-xl font-bold text-white">SaaSPro</span>
            </motion.div>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              The all-in-one platform to build, manage, and scale your SaaS business.
            </p>

            <form onSubmit={handleNewsletter} className="mt-6">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Newsletter</label>
              <div className="mt-2 flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-60 cursor-pointer"
                >
                  {status === 'loading' ? '...' : 'Join'}
                </button>
              </div>
              {message && (
                <p className={`mt-1 text-xs ${status === 'success' ? 'text-green-400' : 'text-red-400'}`}>
                  {message}
                </p>
              )}
            </form>

            <div className="mt-6 flex gap-4">
              {['twitter', 'github', 'linkedin', 'youtube'].map((social, i) => (
                <motion.a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-indigo-600 transition-colors"
                  aria-label={social}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.08 }}
                >
                  <span className="text-xs text-gray-400 capitalize">{social[0]}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <motion.div key={category} variants={colVariants}>
              <motion.h4
                className="text-sm font-semibold text-white uppercase tracking-wider"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                {category}
              </motion.h4>
              <ul className="mt-4 space-y-3">
                {links.map((link, i) => (
                  <motion.li
                    key={link}
                    custom={i}
                    variants={linkVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    <motion.a
                      href="#"
                      className="text-sm text-gray-400 hover:text-white transition-colors inline-block"
                      whileHover={{ x: 4 }}
                    >
                      {link}
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <motion.p className="text-sm text-gray-500" whileHover={{ color: '#fff' }}>
            &copy; Mahreen.2026. All rights reserved.
          </motion.p>
          <div className="flex gap-6 text-sm text-gray-500">
            <motion.a href="#" className="hover:text-white transition-colors" whileHover={{ y: -1 }}>
              Privacy Policy
            </motion.a>
            <motion.a href="#" className="hover:text-white transition-colors" whileHover={{ y: -1 }}>
              Terms of Service
            </motion.a>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  )
}
