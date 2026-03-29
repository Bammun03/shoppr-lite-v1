import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Truck, RefreshCw, Shield } from 'lucide-react'
import { useFetch } from '../hooks/useFetch'
import { API_BASE, MARQUEE_ITEMS, SHOWCASE_CATEGORIES } from '../utils/constants'
import ProductCard from '../components/ProductCard'
import BlogCard from '../components/BlogCard'
import { ProductSkeletonGrid } from '../components/ProductSkeleton'
import s from './HomePage.module.css'

const TRUST = [
  { icon: Truck,     title: 'Free Delivery',   desc: 'On all orders over $150' },
  { icon: RefreshCw, title: '30-Day Returns',  desc: 'No questions asked policy' },
  { icon: Shield,    title: 'Secure Checkout', desc: 'SSL encrypted & PCI compliant' },
]

export default function HomePage() {
  const { data: prodData, loading: prodLoading } = useFetch(`${API_BASE}/products?limit=100`)
  const { data: postData, loading: postLoading } = useFetch(`${API_BASE}/posts?limit=6`)

  const topRated = useMemo(() => {
    const all = prodData?.products ?? []
    return [...all].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0)).slice(0, 8)
  }, [prodData])

  const posts = useMemo(() => (postData?.posts ?? []).slice(0, 3), [postData])
  const totalProducts = prodData?.total ?? 194

  return (
    <div className={s.page}>

      {/* ══ HERO ══ */}
      <section className={s.hero}>
        <div className={s.heroOverlay} />
        <div className={`container ${s.heroInner}`}>
          <div className={s.heroContent}>
            <p className={s.heroEyebrow}><span /> NEW SEASON ARRIVALS</p>
            <h1 className={s.heroTitle}>
              Elevate<br />
              Your <em className={s.heroEm}>Style</em><br />
              Game.
            </h1>
            <p className={s.heroSub}>
              Premium fashion, footwear and tech — curated for the
              modern lifestyle. Free shipping on orders over $150.
            </p>
            <Link to="/shop" className={`btn btn-gold btn-lg ${s.heroCta}`}>
              Shop Collection <ArrowRight size={18} />
            </Link>
          </div>
        </div>
        {/* Scroll indicator */}
        <div className={s.heroScroll}>
          <span>Scroll</span>
          <div className={s.heroScrollLine} />
        </div>
      </section>

      {/* ══ STATS BAR ══ */}
      <div className={s.statsBar}>
        <div className={`container ${s.statsInner}`}>
          {[
            { num: `${totalProducts}+`, label: 'Products' },
            { num: '48,000+',           label: 'Happy Customers' },
            { num: '20',                label: 'Categories' },
          ].map(stat => (
            <div key={stat.label} className={s.stat}>
              <span className={s.statNum}>{stat.num}</span>
              <span className={s.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ══ MARQUEE ══ */}
      <div className={s.marqueeWrap}>
        <div className={s.marqueeTrack}>
          {MARQUEE_ITEMS.map((item, i) => (
            <span key={i} className={s.marqueeItem}>
              <span className={s.marqueeDot}>✦</span> {item}
            </span>
          ))}
        </div>
      </div>

      {/* ══ SHOP BY CATEGORY ══ */}
      <section className={s.section}>
        <div className="container">
          <div className={s.secHead}>
            <p className={s.eyebrow}>Shop By</p>
            <h2 className={s.secTitle}>
              Category<span className={s.titleDot}>.</span>
            </h2>
          </div>

          <div className={s.catGrid}>
            {/* Big tile */}
            <Link
              to={`/shop?cat=${SHOWCASE_CATEGORIES[0].slug}`}
              className={`${s.catTile} ${s.catTileBig}`}
              style={{ backgroundImage: `url(${SHOWCASE_CATEGORIES[0].img})` }}
            >
              <div className={s.catOverlay} />
              <div className={s.catLabel}>
                <p className={s.catEye}>Collection</p>
                <p className={s.catName}>{SHOWCASE_CATEGORIES[0].label}</p>
              </div>
            </Link>

            {/* Small tiles */}
            <div className={s.catSmalls}>
              {SHOWCASE_CATEGORIES.slice(1).map(cat => (
                <Link
                  key={cat.slug}
                  to={`/shop?cat=${cat.slug}`}
                  className={s.catTile}
                  style={{ backgroundImage: `url(${cat.img})` }}
                >
                  <div className={s.catOverlay} />
                  <div className={s.catLabel}>
                    <p className={s.catEye}>Collection</p>
                    <p className={s.catName}>{cat.label}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ TOP RATED PRODUCTS ══ */}
      <section className={`${s.section} ${s.sectionCream}`}>
        <div className="container">
          <div className={s.secHeadRow}>
            <div>
              <p className={s.eyebrow}>Editor's Pick</p>
              <h2 className={s.secTitle2}>
                Top rated<br />
                <span className={s.secTitle2Muted}>products.</span>
              </h2>
            </div>
            <Link to="/shop?sort=rating" className={s.viewAll}>
              View all <ArrowUpRight size={16} />
            </Link>
          </div>

          {prodLoading
            ? <ProductSkeletonGrid count={8} />
            : (
              <div className={s.prodGrid}>
                {topRated.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            )
          }
        </div>
      </section>

      {/* ══ TRUST STRIP ══ */}
      <section className={s.trust}>
        <div className={`container ${s.trustInner}`}>
          {TRUST.map(t => (
            <div key={t.title} className={s.trustItem}>
              <div className={s.trustIcon}>
                <t.icon size={22} />
              </div>
              <div>
                <p className={s.trustTitle}>{t.title}</p>
                <p className={s.trustDesc}>{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ PROMO BANNER ══ */}
      <section className={s.promo}>
        <div className={s.promoPattern} />
        <div className={`container ${s.promoInner}`}>
          <p className={s.promoEye}>Limited Time Offer</p>
          <h2 className={s.promoTitle}>
            Free shipping on<br />
            <em className={s.promoEm}>every order</em> over $150
          </h2>
          <p className={s.promoSub}>
            No code needed. Just add to cart and watch the magic happen.
          </p>
          <Link to="/shop" className={`btn btn-gold btn-lg ${s.promoCta}`}>
            SHOP NOW <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* ══ BLOG PREVIEW ══ */}
      <section className={s.section}>
        <div className="container">
          <div className={s.secHeadRow}>
            <div>
              <p className={s.eyebrow}>From The Journal</p>
              <h2 className={s.secTitle}>
                Style stories<br />
                <span className={s.secTitleMuted}>& news.</span>
              </h2>
            </div>
            <Link to="/blog" className={s.viewAll}>
              All posts <ArrowUpRight size={16} />
            </Link>
          </div>

          {postLoading ? (
            <div className={s.blogGrid}>
              {[0, 1, 2].map(i => (
                <div key={i} className={s.blogSkel}>
                  <div className="skeleton" style={{ height: 200, borderRadius: 'var(--r-lg) var(--r-lg) 0 0' }} />
                  <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '.75rem' }}>
                    <div className="skeleton" style={{ height: 11, width: '40%' }} />
                    <div className="skeleton" style={{ height: 18 }} />
                    <div className="skeleton" style={{ height: 18, width: '75%' }} />
                    <div className="skeleton" style={{ height: 13 }} />
                    <div className="skeleton" style={{ height: 13, width: '80%' }} />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className={s.blogGrid}>
              {posts.map(post => <BlogCard key={post.id} post={post} />)}
            </div>
          )}
        </div>
      </section>

    </div>
  )
}
