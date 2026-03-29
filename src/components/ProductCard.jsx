import { Link } from 'react-router-dom'
import { ShoppingBag, Check } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/helpers'
import { FALLBACK_IMG } from '../utils/constants'
import StarRating from './StarRating'
import s from './ProductCard.module.css'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)
  const inStock = (product.stock ?? 0) > 0

  function handleAdd(e) {
    e.preventDefault()
    e.stopPropagation()
    if (!inStock || added) return
    addItem(product, 1)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <Link to={`/shop/${product.id}`} className={s.card}>
      {/* Image */}
      <div className={s.imgWrap}>
        <img
          src={product.thumbnail}
          alt={product.title}
          className={s.img}
          onError={e => { e.target.src = FALLBACK_IMG }}
          loading="lazy"
        />
        {!inStock && (
          <div className={s.oosBadge}>
            <span>Out of stock</span>
          </div>
        )}
        <button
          className={`${s.addBtn} ${added ? s.addedBtn : ''}`}
          onClick={handleAdd}
          disabled={!inStock}
          aria-label={`Add ${product.title} to cart`}
        >
          {added ? <><Check size={14} /> Added!</> : <><ShoppingBag size={14} /> Add to cart</>}
        </button>
      </div>

      {/* Info */}
      <div className={s.body}>
        <p className={s.cat}>{product.category?.replace(/-/g, ' ')}</p>
        <h3 className={s.title}>{product.title}</h3>
        <div className={s.foot}>
          <span className={s.price}>{formatPrice(product.price)}</span>
          {product.rating != null && (
            <div className={s.rating}>
              <StarRating rating={product.rating} size={12} />
              <span className={s.rval}>{product.rating.toFixed(1)}</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}
