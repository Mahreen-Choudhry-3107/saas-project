import { motion } from 'framer-motion'

const steps = [
  {
    step: '01',
    title: 'Create Your Account',
    description: 'Sign up in under 2 minutes. No credit card required to start.',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=500&h=350&fit=crop',
  },
  {
    step: '02',
    title: 'Configure Your Workspace',
    description: 'Set up your workspace, invite team members, and connect your tools.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=350&fit=crop',
  },
  {
    step: '03',
    title: 'Launch & Monitor',
    description: 'Go live and track performance with real-time analytics at your fingertips.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=350&fit=crop',
  },
]

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut', delay: i * 0.15 },
  }),
}

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Get Started in 3 Simple Steps
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            From signup to launch in minutes — no technical expertise required.
          </p>
        </motion.div>

        <div className="space-y-12 md:space-y-20">
          {steps.map((item, idx) => (
            <motion.div
              key={idx}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={sectionVariants}
              className={`flex flex-col md:flex-row gap-8 items-center ${
                idx % 2 === 1 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <motion.div
                className="flex-1"
                initial={{ opacity: 0, x: idx % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <motion.span
                  className="text-6xl md:text-7xl font-bold text-indigo-100 select-none block"
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  {item.step}
                </motion.span>
                <h3 className="text-2xl font-semibold text-gray-900 mt-2">{item.title}</h3>
                <p className="mt-3 text-gray-600 text-lg leading-relaxed">{item.description}</p>
              </motion.div>
              <motion.div
                className="flex-1"
                initial={{ opacity: 0, x: idx % 2 === 0 ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <motion.img
                  src={item.image}
                  alt={item.title}
                  className="w-full rounded-2xl shadow-lg"
                  whileHover={{ scale: 1.02, boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15)' }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
