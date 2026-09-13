import { motion } from 'framer-motion'

const PRODUCTS = [
  {
    name: 'Radiance Face Serum',
    price: '$48.00',
    image:
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Nourishing Body Lotion',
    price: '$32.00',
    image:
      'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Purifying Clay Mask',
    price: '$38.00',
    image:
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Gentle Exfoliating Scrub',
    price: '$28.00',
    image:
      'https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=800&auto=format&fit=crop',
  },
]

export default function Products() {
  return (
    <section id="shop" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-naturally-dark">
              Our Bestsellers
            </h2>
            <p className="mt-4 max-w-xl text-lg text-gray-600 leading-relaxed">
              Tried, tested and loved — the formulas our community reaches for again and again.
            </p>
          </div>
          <a
            href="#shop"
            className="shrink-0 text-base font-medium text-naturally-dark hover:text-naturally-green transition-colors duration-300"
          >
            Shop All Products &rarr;
          </a>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-naturally-light">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <button className="absolute bottom-4 left-4 right-4 py-3 rounded-full bg-white/80 backdrop-blur-sm text-sm font-medium text-naturally-dark opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-naturally-green hover:text-white">
                  Add to Cart
                </button>
              </div>
              <h3 className="mt-4 text-base font-medium text-naturally-dark transition-colors duration-300 group-hover:text-naturally-green">
                {product.name}
              </h3>
              <p className="mt-1 text-base text-gray-600">{product.price}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
