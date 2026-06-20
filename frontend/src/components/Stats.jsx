import { motion } from 'framer-motion'

const stats = [
  { value: '10,000+', label: 'Active Users' },
  { value: '98.9%', label: 'Uptime' },
  { value: '200+', label: 'Integrations' },
  { value: '4.9/5', label: 'Customer Rating' },
]

const companies = [
  'TechCorp', 'InnovateLab', 'DataFlow', 'CloudBase', 'NexGen', 'AlphaStack',
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const statVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5 } },
}

const companyVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.4 },
  }),
}

export default function Stats() {
  return (
    <section className="py-16 md:py-20 bg-white border-y border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <motion.p
            className="text-sm font-semibold text-gray-500 uppercase tracking-wider"
            initial={{ opacity: 0, letterSpacing: '-0.05em' }}
            whileInView={{ opacity: 1, letterSpacing: '0.1em' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Trusted by industry leaders
          </motion.p>
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-8 md:gap-16 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {companies.map((name, i) => (
            <motion.span
              key={name}
              custom={i}
              variants={companyVariants}
              className="text-xl font-bold text-gray-300 select-none"
              whileHover={{ color: '#6366f1', scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              {name}
            </motion.span>
          ))}
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={statVariants}
              className="text-center"
              whileHover={{ y: -4 }}
            >
              <motion.div
                className="text-3xl md:text-4xl font-bold text-indigo-600"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                {stat.value}
              </motion.div>
              <div className="mt-1 text-sm text-gray-500">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
