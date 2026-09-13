import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const TESTIMONIALS = [
  {
    quote:
      'My skin has never looked calmer. Three months in and the redness I had given up on has genuinely settled.',
    name: 'Amara Okafor',
    title: 'Verified Buyer',
  },
  {
    quote:
      'I came for the sustainability and stayed for the results. The serum is the first one I have ever finished to the last drop.',
    name: 'Priya Raghunathan',
    title: 'Verified Buyer',
  },
  {
    quote:
      'Beautifully made, honestly sourced, and it actually works. Rare to get all three in one bottle.',
    name: 'Helena Vasquez',
    title: 'Verified Buyer',
  },
]

export default function Testimonials() {
  return (
    <section className="py-24 bg-naturally-dark text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif">Loved by our Community</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.figure
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="rounded-2xl bg-white/5 backdrop-blur-sm p-8"
            >
              <div className="flex gap-1" aria-label="Rated 5 out of 5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-naturally-green text-naturally-green" />
                ))}
              </div>
              <blockquote className="mt-6 text-lg leading-relaxed text-white/90">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6">
                <div className="text-base font-medium">{testimonial.name}</div>
                <div className="mt-1 text-sm text-white/60">{testimonial.title}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
