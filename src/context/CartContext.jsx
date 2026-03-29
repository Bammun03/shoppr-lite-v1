import { createContext, useContext, useState, useCallback, useMemo } from 'react'
import { SHIPPING_COST, TAX_RATE, FREE_SHIPPING_THRESHOLD } from '../utils/constants'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState([])

  const addItem = useCallback((product, qty = 1) => {
    setItems(prev => {
      const found = prev.find(i => i.product.id === product.id)
      if (found) {
        return prev.map(i =>
          i.product.id === product.id
            ? { ...i, qty: Math.min(i.qty + qty, i.product.stock ?? 99) }
            : i
        )
      }
      return [...prev, { product, qty }]
    })
  }, [])

  const updateQty = useCallback((productId, qty) => {
    if (qty <= 0) setItems(prev => prev.filter(i => i.product.id !== productId))
    else setItems(prev => prev.map(i => i.product.id === productId ? { ...i, qty } : i))
  }, [])

  const removeItem = useCallback((productId) =>
    setItems(prev => prev.filter(i => i.product.id !== productId)), [])

  const clearCart = useCallback(() => setItems([]), [])

  const subtotal   = useMemo(() => items.reduce((s, i) => s + i.product.price * i.qty, 0), [items])
  const totalItems = useMemo(() => items.reduce((s, i) => s + i.qty, 0), [items])
  const shipping   = subtotal > 0 && subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST
  const tax        = subtotal * TAX_RATE
  const total      = subtotal + shipping + tax
  const amountToFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
  const freeProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)

  const value = useMemo(() => ({
    items, addItem, updateQty, removeItem, clearCart,
    subtotal, totalItems, shipping, tax, total,
    amountToFree, freeProgress,
  }), [items, addItem, updateQty, removeItem, clearCart,
       subtotal, totalItems, shipping, tax, total, amountToFree, freeProgress])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be inside CartProvider')
  return ctx
}
