import { useState, useEffect } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import { ShoppingBag, Search, X, Menu } from 'lucide-react'
import { useCart } from '../context/CartContext'
import s from './Navbar.module.css'

export default function Navbar() {
  const { totalItems } = useCart()
  const [scrolled,    setScrolled]    = useState(false)
  const [menuOpen,    setMenuOpen]    = useState(false)
  const [searchOpen,  setSearchOpen]  = useState(false)
  const [q, setQ] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 6)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  function handleSearch(e) {
    e.preventDefault()
    if (!q.trim()) return
    navigate(`/shop?q=${encodeURIComponent(q.trim())}`)
    setQ(''); setSearchOpen(false); setMenuOpen(false)
  }

  const nl = ({ isActive }) => `${s.link} ${isActive ? s.active : ''}`

  return (
    <>
      {/* ── Announcement bar ── */}
      <div className={s.bar}>
        Free shipping on orders over $150&nbsp;&nbsp;·&nbsp;&nbsp;Easy 30-day returns
      </div>

      {/* ── Main nav ── */}
      <header className={`${s.nav} ${scrolled ? s.scrolled : ''}`}>
        <div className={`container ${s.inner}`}>

          {/* Logo */}
          <Link to="/" className={s.logo}>Shoppr</Link>

          {/* Desktop links */}
          <nav className={s.links}>
            <NavLink to="/shop" className={nl}>Shop</NavLink>
            <NavLink to="/blog" className={nl}>Post</NavLink>
          </nav>

          {/* Actions */}
          <div className={s.actions}>
            <button
              className={`btn btn-ghost btn-icon ${s.iconBtn}`}
              onClick={() => { setSearchOpen(v => !v); setMenuOpen(false) }}
              aria-label="Toggle search"
            >
              {searchOpen ? <X size={20} /> : <Search size={20} />}
            </button>

            <Link to="/cart" className={s.cartBtn} aria-label={`Cart (${totalItems} items)`}>
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className={s.badge}>{totalItems > 99 ? '99+' : totalItems}</span>
              )}
            </Link>

            <button
              className={`btn btn-ghost btn-icon ${s.ham}`}
              onClick={() => { setMenuOpen(v => !v); setSearchOpen(false) }}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* ── Search bar ── */}
        {searchOpen && (
          <div className={s.searchBar}>
            <form className="container" onSubmit={handleSearch}>
              <div className={s.searchRow}>
                <Search size={16} className={s.sIcon} />
                <input
                  className={`input ${s.sInput}`}
                  value={q}
                  onChange={e => setQ(e.target.value)}
                  placeholder="Search products, brands, categories…"
                  autoFocus
                />
                {q && (
                  <button type="button" className={s.clearQ} onClick={() => setQ('')}>
                    <X size={14} />
                  </button>
                )}
                <button type="submit" className="btn btn-dark btn-sm">Search</button>
              </div>
            </form>
          </div>
        )}

        {/* ── Mobile menu ── */}
        {menuOpen && (
          <div className={s.mobile}>
            <nav className={s.mobileLinks}>
              <NavLink to="/"     className={nl} end  onClick={() => setMenuOpen(false)}>Home</NavLink>
              <NavLink to="/shop" className={nl}      onClick={() => setMenuOpen(false)}>Shop</NavLink>
              <NavLink to="/blog" className={nl}      onClick={() => setMenuOpen(false)}>Blog</NavLink>
              <NavLink to="/cart" className={nl}      onClick={() => setMenuOpen(false)}>
                Cart {totalItems > 0 && `(${totalItems})`}
              </NavLink>
            </nav>
          </div>
        )}
      </header>
    </>
  )
}
