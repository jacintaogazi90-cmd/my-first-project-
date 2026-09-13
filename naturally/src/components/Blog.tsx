import { motion } from 'framer-motion'

const POSTS = [
  {
    badge: 'Education',
    date: 'March 12, 2025',
    title: 'How to Read a Skincare Label Without a Chemistry Degree',
    image:
      'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=800&auto=format&fit=crop',
  },
  {
    badge: 'Lifestyle',
    date: 'February 28, 2025',
    title: 'Building a Five-Minute Routine That Actually Sticks',
    image:
      'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800&auto=format&fit=crop',
  },
  {
    badge: 'Sustainability',
    date: 'February 9, 2025',
    title: 'What Regenerative Farming Means for What Is in Your Bottle',
    image:
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=800&auto=format&fit=crop',
  },
]

export default function Blog() {
  return (
    <section id="blog" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-naturally-dark">
            The Natural Journal
          </h2>
          <a
            href="#blog"
            className="shrink-0 text-base font-medium text-naturally-dark hover:text-naturally-green transition-colors duration-300"
          >
            Read the Blog &rarr;
          </a>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {POSTS.map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group"
            >
              <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-medium text-naturally-dark">
                  {post.badge}
                </span>
              </div>
              <p className="mt-4 text-sm text-gray-500">{post.date}</p>
              <h3 className="mt-2 text-xl font-serif text-naturally-dark transition-colors duration-300 group-hover:text-naturally-green">
                {post.title}
              </h3>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
