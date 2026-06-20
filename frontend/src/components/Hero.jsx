import { motion } from 'framer-motion'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const imageVariants = {
  hidden: { opacity: 0, x: 80, scale: 0.95 },
  visible: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.8, ease: 'easeOut' } },
}

export default function Hero() {
  return (
    <section className="pt-28 pb-20 md:pt-36 md:pb-28 bg-white overflow-hidden">
      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 rounded-full text-indigo-700 text-sm font-medium mb-6"
            >
              <motion.span
                className="w-2 h-2 bg-indigo-600 rounded-full"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              Now in Public Beta
            </motion.div>
            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight"
            >
              Build Smarter{' '}
              <span className="text-indigo-600">Faster</span>
              <br />
              With SaaSPro
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="mt-6 text-lg text-gray-600 leading-relaxed max-w-lg"
            >
              The all-in-one platform that helps you launch, manage, and scale your SaaS business with zero friction.
            </motion.p>
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(79,70,229,0.3)' }}
                whileTap={{ scale: 0.95 }}
                className="bg-indigo-600 text-white px-8 py-3.5 rounded-xl text-base font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 cursor-pointer"
              >
                Start Free Trial
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: '#f9fafb' }}
                whileTap={{ scale: 0.95 }}
                className="border border-gray-300 text-gray-700 px-8 py-3.5 rounded-xl text-base font-semibold hover:bg-gray-50 transition-colors cursor-pointer"
              >
                Watch Demo
              </motion.button>
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="mt-8 flex items-center gap-4 text-sm text-gray-500"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <motion.img
                    key={i}
                    src={`https://i.pravatar.cc/40?img=${i}`}
                    alt=""
                    className="w-10 h-10 rounded-full border-2 border-white"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + i * 0.08 }}
                  />
                ))}
              </div>
              <span>
                Trusted by <strong className="text-gray-900">2,000+</strong> teams
              </span>
            </motion.div>
          </div>

          <motion.div className="relative" variants={imageVariants}>
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-indigo-100/50 to-transparent rounded-3xl"
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.img
              src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&h=500&fit=crop"
              alt="SaaS dashboard"
              className="relative w-full rounded-3xl shadow-2xl"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4 }}
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
