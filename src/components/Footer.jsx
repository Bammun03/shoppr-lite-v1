import { Link } from 'react-router-dom'
import s from './Footer.module.css'

const COLS = [
  {
    title: 'Shop',
    links: [
      { label: 'All Products',    to: '/shop' },
      { label: 'Men',             to: '/shop?cat=mens-shirts' },
      { label: 'Women',           to: '/shop?cat=womens-dresses' },
      { label: 'Kids',            to: '/shop?cat=tops' },
      { label: 'Electronics',     to: '/shop?cat=smartphones' },
      { label: 'Footwear',        to: '/shop?cat=mens-shoes' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'Returns',         to: '/' },
      { label: 'Shipping info',   to: '/' },
      { label: 'Size guide',      to: '/' },
      { label: 'Contact us',      to: '/' },
    ],
  },
  {
    title: 'Journal',
    links: [{ label: 'All Posts', to: '/blog' }],
  },
]

export default function Footer() {
  return (
    <footer className={s.footer}>
      <div className={`container ${s.top}`}>
        {/* Brand */}
        <div className={s.brand}>
          <Link to="/" className={s.logo}>Shoppr</Link>
          <p className={s.tagline}>
            Fashion, electronics and lifestyle —<br /> delivered to your door.
          </p>
        </div>

        {/* Link columns */}
        {COLS.map(col => (
          <div key={col.title} className={s.col}>
            <h4 className={s.colTitle}>{col.title}</h4>
            <ul className={s.colLinks}>
              {col.links.map(l => (
                <li key={l.label}>
                  <Link to={l.to} className={s.colLink}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className={s.bottom}>
        <div className={`container ${s.bottomInner}`}>
          <div className={s.company}>
            <span className={s.companyTitle}>Company</span>
            <Link to="/" className={s.colLink}>About</Link>
            <Link to="/" className={s.colLink}>Careers</Link>
            <Link to="/" className={s.colLink}>Privacy Policy</Link>
          </div>
          <p className={s.copy}>
            © {new Date().getFullYear()} Shoppr Lite — Powered by DummyJSON API
          </p>
        </div>
      </div>
    </footer>
  )
}
