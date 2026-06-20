import { motion } from 'framer-motion'

const testimonials = [
  {
    quote: 'SaaSPro transformed how we manage our product. The analytics alone saved us 20 hours a week. Highly recommend!',
    name: 'Sarah Chen',
    role: 'CTO, TechCorp',
    avatar: 'https://i.pravatar.cc/80?img=5',
  },
  {
    quote: 'We evaluated 6 platforms before choosing SaaSPro. Nothing else comes close in terms of ease of use and power.',
    name: 'Marcus Johnson',
    role: 'Founder, InnovateLab',
    avatar: 'https://i.pravatar.cc/80?img=11',
  },
  {
    quote: 'The integration ecosystem is incredible. We connected our entire stack in under an hour. Game changer for our team.',
    name: 'Emily Rodriguez',
    role: 'VP Engineering, DataFlow',
    avatar: 'https://i.pravatar.cc/80?img=9',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Loved by Teams Everywhere
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            See what our customers have to say about their experience.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={cardVariants}
              whileHover={{ y: -8, boxShadow: '0 25px 50px -12px rgba(79,70,229,0.15)' }}
              className="p-8 rounded-2xl border border-gray-100 bg-white"
            >
              <motion.div
                className="flex gap-1 text-indigo-600 mb-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                {[...Array(5)].map((_, i) => (
                  <motion.svg
                    key={i}
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.08 }}
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </motion.svg>
                ))}
              </motion.div>
              <motion.p
                className="text-gray-600 leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                &ldquo;{t.quote}&rdquo;
              </motion.p>
              <motion.div
                className="mt-6 flex items-center gap-3"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                <motion.img
                  src={t.avatar}
                  alt={t.name}
                  className="w-12 h-12 rounded-full"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                />
                <div>
                  <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                  <div className="text-gray-500 text-xs">{t.role}</div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
