import { motion } from 'framer-motion'

// Drop a looping background clip at `public/hero.mp4` to enable the video
// background. Until then the poster frame carries the section.
const HERO_VIDEO = '/hero.mp4'
const HERO_POSTER =
  'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=1600&auto=format&fit=crop'

export default function Hero() {
  return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden">
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={HERO_VIDEO}
        poster={HERO_POSTER}
        autoPlay
        muted
        loop
        playsInline
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl lg:text-7xl font-serif leading-tight text-naturally-dark"
        >
          Pure, Natural Beauty.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-6 max-w-2xl mx-auto text-xl font-sans text-gray-800"
        >
          Discover our new collection of sustainable, organic skincare products designed to enhance
          your natural glow.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <a
            href="#shop"
            className="px-8 py-4 rounded-full bg-naturally-dark text-white text-base font-medium hover:bg-[#1a250e] transition-colors duration-300"
          >
            Shop Collection
          </a>
          <a
            href="#about"
            className="relative text-base font-medium text-naturally-dark after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 hover:after:w-full after:bg-naturally-dark after:transition-all after:duration-300"
          >
            Our Story
          </a>
        </motion.div>
      </div>
    </section>
  )
}
