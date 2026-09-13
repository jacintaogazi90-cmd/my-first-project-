import { motion } from 'framer-motion'
import { Leaf, Recycle, ShieldCheck } from 'lucide-react'

const FEATURES = [
  {
    icon: Leaf,
    title: '100% Organic',
    copy: 'Every formula is built from certified organic botanicals, with nothing synthetic added along the way.',
  },
  {
    icon: Recycle,
    title: 'Sustainably Sourced',
    copy: 'We partner directly with growers who farm regeneratively, and ship in fully recyclable packaging.',
  },
  {
    icon: ShieldCheck,
    title: 'Clinically Proven',
    copy: 'Independently tested for efficacy and tolerance, so gentle never has to mean ineffective.',
  },
]

export default function Features() {
  return (
    <section id="sustainability" className="py-24 bg-naturally-light">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-naturally-dark">
            Nature's Best, For You
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-white flex items-center justify-center">
                  <Icon className="w-7 h-7 text-naturally-green" />
                </div>
                <h3 className="mt-6 text-xl font-serif text-naturally-dark">{feature.title}</h3>
                <p className="mt-3 text-base text-gray-600 leading-relaxed">{feature.copy}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
