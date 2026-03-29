import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Trash2, ShoppingBag, ArrowLeft, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/helpers'
import { FALLBACK_IMG } from '../utils/constants'
import QuantityControl from '../components/QuantityControl'
import FreeShippingBar from '../components/FreeShippingBar'
import ConfirmDialog   from '../components/ConfirmDialog'
import s from './CartPage.module.css'

export default function CartPage() {
  const {
    items, updateQty, removeItem, clearCart,
    subtotal, shipping, tax, total,
    amountToFree, freeProgress,
  } = useCart()

  const [confirmOpen, setConfirmOpen] = useState(false)

  /* ── EMPTY CART ── */
  if (items.length === 0) return (
    <div className="container" style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
      <div className="empty-state">
        <ShoppingBag size={56} />
        <h3>Your cart is empty</h3>
        <p>You haven't added anything yet. Browse our collection and find something you love.</p>
        <Link to="/shop" className="btn btn-dark btn-lg">
          <ArrowLeft size={15} /> Continue Shopping
        </Link>
      </div>
    </div>
  )

  return (
    <div className={s.page}>
      <div className="container">
        <div className={s.hdr}>
          <h1 className={s.title}>Shopping Cart</h1>
          <span className={s.count}>{items.length} item{items.length !== 1 ? 's' : ''}</span>
        </div>

        <div className={s.layout}>
          {/* ── ITEMS ── */}
          <div className={s.items}>
            {/* Table header */}
            <div className={s.tHead}>
              <span>Product</span>
              <span>Quantity</span>
              <span>Price</span>
              <span />
            </div>

            {items.map(({ product, qty }) => (
              <div key={product.id} className={s.row}>
                {/* Product info */}
                <Link to={`/shop/${product.id}`} className={s.rowLeft}>
                  <div className={s.rowImg}>
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      onError={e => { e.target.src = FALLBACK_IMG }}
                    />
                  </div>
                  <div className={s.rowInfo}>
                    <p className={s.rowCat}>{product.category?.replace(/-/g, ' ')}</p>
                    <h3 className={s.rowTitle}>{product.title}</h3>
                    {product.brand && <p className={s.rowBrand}>{product.brand}</p>}
                    <p className={s.rowUnit}>{formatPrice(product.price)} each</p>
                  </div>
                </Link>

                {/* Qty */}
                <div className={s.rowQty}>
                  <QuantityControl
                    value={qty}
                    onChange={v => updateQty(product.id, v)}
                    min={1}
                    max={product.stock ?? 99}
                    size="sm"
                  />
                </div>

                {/* Line total */}
                <p className={s.rowTotal}>{formatPrice(product.price * qty)}</p>

                {/* Remove */}
                <button
                  className={`btn btn-ghost btn-icon ${s.removeBtn}`}
                  onClick={() => removeItem(product.id)}
                  aria-label={`Remove ${product.title}`}
                >
                  <X size={16} />
                </button>
              </div>
            ))}

            {/* Actions row */}
            <div className={s.rowActions}>
              <Link to="/shop" className="btn btn-ghost btn-sm">
                <ArrowLeft size={14} /> Continue Shopping
              </Link>
              <button
                className={`btn btn-ghost btn-sm ${s.clearBtn}`}
                onClick={() => setConfirmOpen(true)}
              >
                <Trash2 size={14} /> Clear Cart
              </button>
            </div>
          </div>

          {/* ── ORDER SUMMARY ── */}
          <aside className={s.summary}>
            <h2 className={s.sumTitle}>Order Summary</h2>

            <FreeShippingBar amountToFree={amountToFree} freeProgress={freeProgress} />

            <div className={s.lines}>
              <div className={s.line}>
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className={s.line}>
                <span>Shipping</span>
                <span className={shipping === 0 ? s.free : ''}>
                  {shipping === 0 ? 'FREE' : formatPrice(shipping)}
                </span>
              </div>
              <div className={s.line}>
                <span>Estimated Tax (8%)</span>
                <span>{formatPrice(tax)}</span>
              </div>
            </div>

            <div className={s.totalLine}>
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>

            <button className="btn btn-dark btn-lg" style={{ width: '100%' }} disabled>
              Proceed to Checkout
            </button>
            <p className={s.demoNote}>Demo — no real checkout implemented</p>
            <p className={s.secure}>🔒 Payments are encrypted and secure</p>
          </aside>
        </div>
      </div>

      <ConfirmDialog
        isOpen={confirmOpen}
        title="Clear your cart?"
        message="All items will be removed. This cannot be undone."
        confirmLabel="Yes, clear cart"
        dangerous
        onConfirm={() => { clearCart(); setConfirmOpen(false) }}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  )
}
