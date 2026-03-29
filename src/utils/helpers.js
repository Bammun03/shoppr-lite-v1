export function formatPrice(n) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n)
}

export function truncate(str = '', max = 120) {
  return str.length > max ? str.slice(0, max) + '…' : str
}

export function estimateReadTime(body = '') {
  return Math.max(1, Math.ceil(body.trim().split(/\s+/).length / 200))
}

export function syntheticDate(id = 1) {
  const d = new Date('2024-01-01')
  d.setDate(d.getDate() + (id * 7) % 365)
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

export function getRatingStars(rating = 0) {
  return Array.from({ length: 5 }, (_, i) => {
    if (rating >= i + 1)   return 'full'
    if (rating >= i + 0.5) return 'half'
    return 'empty'
  })
}

export function applyFilters(products, { category, query, sort }) {
  let r = [...products]
  if (category && category !== 'all') r = r.filter(p => p.category === category)
  if (query && query.trim()) {
    const q = query.toLowerCase().trim()
    r = r.filter(p =>
      p.title?.toLowerCase().includes(q) ||
      p.description?.toLowerCase().includes(q) ||
      p.brand?.toLowerCase().includes(q) ||
      p.category?.toLowerCase().includes(q)
    )
  }
  switch (sort) {
    case 'price-asc':  r.sort((a, b) => a.price - b.price); break
    case 'price-desc': r.sort((a, b) => b.price - a.price); break
    case 'rating':     r.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0)); break
    case 'name-asc':   r.sort((a, b) => a.title.localeCompare(b.title)); break
  }
  return r
}
