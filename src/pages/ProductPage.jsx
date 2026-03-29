import { useState, useMemo } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ShoppingBag, ArrowLeft, ChevronRight, Check, AlertCircle, Package, Tag } from 'lucide-react'
import { useFetch } from '../hooks/useFetch'
import { useCart } from '../context/CartContext'
import { API_BASE, FALLBACK_IMG } from '../utils/constants'
import { formatPrice } from '../utils/helpers'
import StarRating from '../components/StarRating'
import QuantityControl from '../components/QuantityControl'
import ProductCard from '../components/ProductCard'
import s from './ProductPage.module.css'

export default function ProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addItem } = useCart()

  const [qty, setQty]             = useState(1)
  const [selImg, setSelImg]       = useState(0)
  const [feedback, setFeedback]   = useState(false)

  const { data: product, loading, error } = useFetch(`${API_BASE}/products/${id}`)
  const { data: allData }                 = useFetch(`${API_BASE}/products?limit=100`)

  const images = useMemo(() => {
    if (!product) return []
    return [...new Set([product.thumbnail, ...(product.images ?? [])])]
  }, [product])

  const related = useMemo(() => {
    if (!product || !allData?.products) return []
    return allData.products
      .filter(p => p.category === product.category && p.id !== product.id)
      .slice(0, 4)
  }, [product, allData])

  function handleAdd() {
    if (!product || feedback) return
    addItem(product, qty)
    setFeedback(true)
    setTimeout(() => setFeedback(false), 2200)
  }

  const inStock  = (product?.stock ?? 0) > 0
  const stockLow = product?.stock > 0 && product?.stock <= 5

  /* ── LOADING ── */
  if (loading) return (
    <div className="container" style={{ padding: '3rem 0 6rem' }}>
      <div className={s.skelGrid}>
        <div className={s.skelGallery}>
          <div className="skeleton" style={{ aspectRatio: '1', borderRadius: 'var(--r-lg)' }} />
        </div>
        <div className={s.skelInfo}>
          {[60, 220, 90, 50, 40, 80, 200, 140].map((w, i) => (
            <div key={i} className="skeleton" style={{ height: i === 1 ? 34 : 17, width: w, borderRadius: 4, marginBottom: 14 }} />
          ))}
        </div>
      </div>
    </div>
  )

  /* ── ERROR ── */
  if (error || !product) return (
    <div className="container" style={{ paddingTop: '5rem' }}>
      <div className="error-state">
        <AlertCircle size={40} style={{ color: 'var(--g2)' }} />
        <h3>Product not found</h3>
        <p>{error ?? 'This product may no longer be available.'}</p>
        <button className="btn btn-dark" onClick={() => navigate('/shop')}>
          <ArrowLeft size={15} /> Back to Shop
        </button>
      </div>
    </div>
  )

  return (
    <div className={s.page}>
      <div className="container">
        {/* Breadcrumb */}
        <nav className={s.crumb}>
          <Link to="/shop">Shop</Link>
          <ChevronRight size={13} />
          <Link to={`/shop?cat=${product.category}`}>
            {product.category?.replace(/-/g, ' ')}
          </Link>
          <ChevronRight size={13} />
          <span>{product.title}</span>
        </nav>

        {/* Main layout */}
        <div className={s.grid}>

          {/* Gallery */}
          <div className={s.gallery}>
            <div className={s.mainImg}>
              <img
                src={images[selImg] ?? product.thumbnail}
                alt={product.title}
                onError={e => { e.target.src = FALLBACK_IMG }}
              />
              {!inStock && <div className={s.oosOverlay}>Out of Stock</div>}
            </div>
            {images.length > 1 && (
              <div className={s.thumbs}>
                {images.map((img, i) => (
                  <button
                    key={i}
                    className={`${s.thumb} ${selImg === i ? s.thumbActive : ''}`}
                    onClick={() => setSelImg(i)}
                  >
                    <img src={img} alt={`View ${i + 1}`} onError={e => { e.target.src = FALLBACK_IMG }} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className={s.info}>
            {product.brand && (
              <span className={`badge badge-gold ${s.brandBadge}`}>
                <Tag size={10} /> {product.brand}
              </span>
            )}

            <h1 className={s.title}>{product.title}</h1>

            <div className={s.ratingRow}>
              <StarRating rating={product.rating ?? 0} size={16} showValue />
              <span className={s.ratingNote}>({product.rating?.toFixed(2)} / 5.00)</span>
            </div>

            <p className={s.price}>{formatPrice(product.price)}</p>

            <p className={s.desc}>{product.description}</p>

            {/* Stock */}
            <div className={s.stockRow}>
              {inStock ? (
                <span className={`${s.stockPill} ${s.inStock}`}>
                  <Check size={13} />
                  {stockLow ? `Only ${product.stock} left in stock!` : 'In Stock'}
                </span>
              ) : (
                <span className={`${s.stockPill} ${s.outStock}`}>
                  <AlertCircle size={13} /> Out of Stock
                </span>
              )}
              <span className={s.stockUnits}>
                <Package size={13} /> {product.stock} units available
              </span>
            </div>

            <hr className="divider" />

            {/* Add to cart row */}
            <div className={s.addRow}>
              <QuantityControl
                value={qty}
                onChange={setQty}
                min={1}
                max={product.stock ?? 1}
              />
              <button
                className={`btn btn-dark btn-lg ${s.addBtn} ${feedback ? s.addedBtn : ''}`}
                onClick={handleAdd}
                disabled={!inStock}
              >
                {feedback
                  ? <><Check size={18} /> Added to Cart!</>
                  : <><ShoppingBag size={18} /> Add to Cart</>
                }
              </button>
            </div>

            <Link to="/cart" className={`btn btn-gold btn-lg ${s.viewCartBtn}`}>
              View Cart
            </Link>

            {/* Meta */}
            <div className={s.metaGrid}>
              <div className={s.metaItem}>
                <span className={s.metaKey}>Category</span>
                <Link to={`/shop?cat=${product.category}`} className={s.metaLink}>
                  {product.category?.replace(/-/g, ' ')}
                </Link>
              </div>
              {product.brand && (
                <div className={s.metaItem}>
                  <span className={s.metaKey}>Brand</span>
                  <span className={s.metaVal}>{product.brand}</span>
                </div>
              )}
              <div className={s.metaItem}>
                <span className={s.metaKey}>Rating</span>
                <span className={s.metaVal}>{product.rating?.toFixed(2)} / 5.00</span>
              </div>
              <div className={s.metaItem}>
                <span className={s.metaKey}>Stock</span>
                <span className={s.metaVal}>{product.stock} units</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className={s.related}>
            <h2 className={s.relTitle}>Related Products</h2>
            <div className={s.relGrid}>
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
