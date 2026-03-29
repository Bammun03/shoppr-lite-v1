import { useState, useMemo } from 'react'
import { Search, X, BookOpen } from 'lucide-react'
import { useFetch } from '../hooks/useFetch'
import { API_BASE } from '../utils/constants'
import BlogCard from '../components/BlogCard'
import s from './BlogPage.module.css'

export default function BlogPage() {
  const [query, setQuery] = useState('')
  const { data, loading, error, refetch } = useFetch(`${API_BASE}/posts?limit=30`)
  const posts = useMemo(() => data?.posts ?? [], [data])

  const filtered = useMemo(() => {
    if (!query.trim()) return posts
    const q = query.toLowerCase()
    return posts.filter(p =>
      p.title?.toLowerCase().includes(q) ||
      p.body?.toLowerCase().includes(q) ||
      p.tags?.some(t => t.toLowerCase().includes(q))
    )
  }, [posts, query])

  return (
    <div className={s.page}>
      {/* Header */}
      <div className={s.hdr}>
        <div className="container">
          <p className={s.eyebrow}>THE SHOPPR JOURNAL</p>
          <h1 className={s.title}>Style stories<br /><span className={s.titleMuted}>& news.</span></h1>
          <p className={s.sub}>Thoughtful reads on lifestyle, fashion, and everything in between.</p>
          <div className={s.searchWrap}>
            <Search size={16} className={s.sIcon} />
            <input
              className={`input ${s.sInput}`}
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search articles, tags…"
              autoComplete="off"
            />
            {query && (
              <button className={s.clearBtn} onClick={() => setQuery('')} aria-label="Clear">
                <X size={14} />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="container">
        {!loading && !error && (
          <p className={s.resultCount}>
            {query
              ? `${filtered.length} result${filtered.length !== 1 ? 's' : ''} for "${query}"`
              : `${posts.length} articles`}
          </p>
        )}

        {/* Loading */}
        {loading && (
          <div className={s.grid}>
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className={s.skel}>
                <div className="skeleton" style={{ height: 180, borderRadius: 'var(--r-lg) var(--r-lg) 0 0' }} />
                <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '.75rem' }}>
                  <div className="skeleton" style={{ height: 11, width: '45%' }} />
                  <div className="skeleton" style={{ height: 18 }} />
                  <div className="skeleton" style={{ height: 18, width: '78%' }} />
                  <div className="skeleton" style={{ height: 13 }} />
                  <div className="skeleton" style={{ height: 13, width: '85%' }} />
                  <div className="skeleton" style={{ height: 13, width: '65%' }} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="error-state">
            <h3>Couldn't load posts</h3>
            <p>{error}</p>
            <button className="btn btn-dark" onClick={refetch}>Try Again</button>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && filtered.length === 0 && (
          <div className="empty-state">
            <BookOpen size={48} />
            <h3>No posts found</h3>
            <p>No articles match "{query}". Try different keywords.</p>
            <button className="btn btn-outline" onClick={() => setQuery('')}>Clear Search</button>
          </div>
        )}

        {/* Grid */}
        {!loading && !error && filtered.length > 0 && (
          <div className={s.grid}>
            {filtered.map(post => <BlogCard key={post.id} post={post} />)}
          </div>
        )}
      </div>
    </div>
  )
}
