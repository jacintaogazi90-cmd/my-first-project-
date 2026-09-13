import { Leaf } from 'lucide-react'

// Lucide removed its brand glyphs, so the social icons are inline SVG.
const SOCIALS = [
  {
    label: 'Instagram',
    path: 'M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07zM12 7.83a4.17 4.17 0 1 0 0 8.34 4.17 4.17 0 0 0 0-8.34zm0 6.88a2.71 2.71 0 1 1 0-5.42 2.71 2.71 0 0 1 0 5.42zm5.31-7.05a.97.97 0 1 1-1.95 0 .97.97 0 0 1 1.95 0z',
  },
  {
    label: 'Twitter',
    path: 'M22 5.92a8.2 8.2 0 0 1-2.36.65 4.12 4.12 0 0 0 1.8-2.27 8.22 8.22 0 0 1-2.6 1 4.1 4.1 0 0 0-7 3.74 11.65 11.65 0 0 1-8.46-4.29 4.1 4.1 0 0 0 1.27 5.47A4.07 4.07 0 0 1 2.8 9.7v.05a4.1 4.1 0 0 0 3.29 4.02 4.1 4.1 0 0 1-1.85.07 4.11 4.11 0 0 0 3.83 2.85A8.23 8.23 0 0 1 2 18.41a11.62 11.62 0 0 0 6.29 1.84c7.55 0 11.68-6.25 11.68-11.67l-.01-.53A8.34 8.34 0 0 0 22 5.92z',
  },
  {
    label: 'Facebook',
    path: 'M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.777-3.91 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.45 2.91h-2.33V22c4.78-.76 8.44-4.92 8.44-9.94z',
  },
]

const LINK_COLUMNS = [
  { heading: 'Shop', links: ['Face Care', 'Body Care', 'Hair Care', 'Gift Sets'] },
  { heading: 'About', links: ['Our Story', 'Sustainability', 'Ingredients', 'Journal'] },
  { heading: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Shipping', 'Returns'] },
]

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2">
              <Leaf className="w-6 h-6 text-naturally-green" />
              <span className="text-2xl font-serif tracking-wide text-naturally-dark">Naturally</span>
            </div>
            <p className="mt-4 text-base text-gray-600 leading-relaxed">
              Sustainable, organic skincare made with traceable botanicals and tested to prove it.
            </p>
            <div className="mt-6 flex items-center gap-4">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  className="text-gray-500 hover:text-naturally-green transition-colors duration-300"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {LINK_COLUMNS.map((column) => (
            <div key={column.heading}>
              <h3 className="text-base font-medium text-naturally-dark">{column.heading}</h3>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-base text-gray-600 hover:text-naturally-green transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-6">
          <p className="text-center text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Naturally. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
