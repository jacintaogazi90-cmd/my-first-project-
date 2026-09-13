import { motion } from 'framer-motion'

const ABOUT_IMAGE =
  'https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=800&auto=format&fit=crop'

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <img
                src={ABOUT_IMAGE}
                alt="Botanicals used in our formulations"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-naturally-green/10" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="w-full lg:w-1/2"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-naturally-dark leading-tight">
              Rooted in Nature. Backed by Science.
            </h2>
            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              We started Naturally with a simple conviction: that what you put on your skin should be
              as considered as what you put in your body. Every ingredient we use is traceable to a
              grower we know by name, harvested on land farmed to be healthier each season.
            </p>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              Botanical does not mean unproven. Our formulations are developed alongside cosmetic
              chemists and tested independently, so the results hold up to scrutiny as well as they
              feel on your skin.
            </p>
            <a
              href="#blog"
              className="mt-8 inline-block px-8 py-4 rounded-full bg-naturally-dark text-white text-base font-medium hover:bg-[#1a250e] transition-colors duration-300"
            >
              Read Our Full Story
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
