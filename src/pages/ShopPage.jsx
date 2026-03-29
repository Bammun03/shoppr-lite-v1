import { useMemo, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, X, LayoutGrid } from 'lucide-react'
import { useFetch } from '../hooks/useFetch'
import { API_BASE, CATEGORIES, SORT_OPTIONS } from '../utils/constants'
import { applyFilters } from '../utils/helpers'
import ProductCard from '../components/ProductCard'
import { ProductSkeletonGrid } from '../components/ProductSkeleton'
import s from './ShopPage.module.css'

export default function ShopPage() {
  const [params, setParams] = useSearchParams()
  const category = params.get('cat')  || 'all'
  const query    = params.get('q')    || ''
  const sort     = params.get('sort') || 'default'

  const { data, loading, error, refetch } = useFetch(`${API_BASE}/products?limit=100`)
  const products = useMemo(() => data?.products ?? [], [data])

  const filtered = useMemo(
    () => applyFilters(products, { category, query, sort }),
    [products, category, query, sort]
  )

  const set = useCallback((key, val) => {
    setParams(prev => {
      const n = new URLSearchParams(prev)
      if (val && val !== 'all' && val !== 'default') n.set(key, val)
      else n.delete(key)
      return n
    })
  }, [setParams])

  const clearAll = () => setParams({})
  const hasFilters = category !== 'all' || query || sort !== 'default'
  const activeLabel = CATEGORIES.find(c => c.slug === category)?.label ?? 'All Products'

  return (
    <div className={s.page}>
      {/* ── Page Header ── */}
      <div className={s.hdr}>
        <div className="container">
          <p className={s.eyebrow}>Our collection</p>
          <h1 className={s.title}>{activeLabel}</h1>
          {!loading && (
            <p className={s.count}>{filtered.length.toLocaleString()} product{filtered.length !== 1 ? 's' : ''}</p>
          )}
        </div>
      </div>

      <div className="container">
        <div className={s.layout}>

          {/* ── SIDEBAR ── */}
          <aside className={s.sidebar}>
            <div className={s.sideCard}>
              <h3 className={s.sideTitle}>Categories</h3>
              <ul className={s.catList}>
                {CATEGORIES.map(cat => (
                  <li key={cat.slug}>
                    <button
                      className={`${s.catBtn} ${category === cat.slug ? s.catActive : ''}`}
                      onClick={() => set('cat', cat.slug)}
                    >
                      {cat.label}
                      {category === cat.slug && <span className={s.catDot} />}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* ── MAIN ── */}
          <div className={s.main}>
            {/* Toolbar */}
            <div className={s.toolbar}>
              {/* Search */}
              <div className={s.searchWrap}>
                <Search size={15} className={s.searchIcon} />
                <input
                  type="text"
                  className={`input ${s.searchInput}`}
                  placeholder="Search products…"
                  value={query}
                  onChange={e => set('q', e.target.value)}
                />
                {query && (
                  <button className={s.clearSearch} onClick={() => set('q', '')} aria-label="Clear search">
                    <X size={14} />
                  </button>
                )}
              </div>

              {/* Sort */}
              <div className={s.sortWrap}>
                <SlidersHorizontal size={14} className={s.sortIcon} />
                <select
                  className={`input select ${s.sortSelect}`}
                  value={sort}
                  onChange={e => set('sort', e.target.value)}
                >
                  {SORT_OPTIONS.map(o => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>

              {hasFilters && (
                <button className={`btn btn-ghost btn-sm ${s.clearBtn}`} onClick={clearAll}>
                  <X size={13} /> Clear all
                </button>
              )}
            </div>

            {/* Active filter chips */}
            {hasFilters && (
              <div className={s.chips}>
                {category !== 'all' && (
                  <span className={s.chip}>
                    {activeLabel}
                    <button onClick={() => set('cat', 'all')}><X size={11} /></button>
                  </span>
                )}
                {query && (
                  <span className={s.chip}>
                    "{query}"
                    <button onClick={() => set('q', '')}><X size={11} /></button>
                  </span>
                )}
                {sort !== 'default' && (
                  <span className={s.chip}>
                    {SORT_OPTIONS.find(o => o.value === sort)?.label}
                    <button onClick={() => set('sort', 'default')}><X size={11} /></button>
                  </span>
                )}
              </div>
            )}

            {/* States */}
            {loading && <ProductSkeletonGrid count={12} />}

            {error && !loading && (
              <div className="error-state">
                <h3>Failed to load products</h3>
                <p>{error}</p>
                <button className="btn btn-dark" onClick={refetch}>Try Again</button>
              </div>
            )}

            {!loading && !error && filtered.length === 0 && (
              <div className="empty-state">
                <LayoutGrid size={48} />
                <h3>No products found</h3>
                <p>
                  {query
                    ? `No results for "${query}". Try a different term or browse by category.`
                    : 'No products match these filters. Try clearing them.'}
                </p>
                <button className="btn btn-outline" onClick={clearAll}>Clear Filters</button>
              </div>
            )}

            {!loading && !error && filtered.length > 0 && (
              <div className={s.grid}>
                {filtered.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
