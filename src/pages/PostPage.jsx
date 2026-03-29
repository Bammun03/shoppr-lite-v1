import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Clock, Eye, ThumbsUp, ThumbsDown, Tag } from 'lucide-react'
import { useFetch } from '../hooks/useFetch'
import { API_BASE, BLOG_IMAGES } from '../utils/constants'
import { estimateReadTime, syntheticDate } from '../utils/helpers'
import s from './PostPage.module.css'

export default function PostPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: post, loading, error } = useFetch(`${API_BASE}/posts/${id}`)

  const img      = BLOG_IMAGES[(Number(id) || 1) % BLOG_IMAGES.length]
  const readTime = post ? estimateReadTime(post.body) : 0
  const date     = post ? syntheticDate(post.id)     : ''

  /* Loading */
  if (loading) return (
    <div className="container" style={{ padding: '3rem 0 6rem', maxWidth: 760 }}>
      <div className="skeleton" style={{ height: 14, width: 120, marginBottom: '2rem' }} />
      <div className="skeleton" style={{ height: 380, borderRadius: 'var(--r-xl)', marginBottom: '2rem' }} />
      <div className="skeleton" style={{ height: 36, width: '70%', marginBottom: '.75rem' }} />
      <div className="skeleton" style={{ height: 36, width: '50%', marginBottom: '2rem' }} />
      {[100, 95, 88, 92, 80, 76].map((w, i) => (
        <div key={i} className="skeleton" style={{ height: 15, width: w + '%', marginBottom: '.625rem' }} />
      ))}
    </div>
  )

  /* Error */
  if (error || !post) return (
    <div className="container" style={{ paddingTop: '5rem' }}>
      <div className="error-state">
        <h3>Post not found</h3>
        <p>{error ?? 'This article may no longer be available.'}</p>
        <button className="btn btn-dark" onClick={() => navigate('/blog')}>
          <ArrowLeft size={15} /> Back to Blog
        </button>
      </div>
    </div>
  )

  return (
    <div className={s.page}>
      <div className={s.inner}>
        {/* Back */}
        <Link to="/blog" className={s.back}>
          <ArrowLeft size={15} /> All posts
        </Link>

        {/* Hero image */}
        <div className={s.heroImg}>
          <img src={img} alt={post.title} onError={e => { e.target.style.display = 'none' }} />
        </div>

        {/* Meta row */}
        <div className={s.metaRow}>
          <span className={s.author}>AUTHOR #{post.userId}</span>
          <span className={s.dot}>·</span>
          <span className={s.metaItem}><Clock size={13} /> {readTime} min read</span>
          <span className={s.dot}>·</span>
          <span className={s.metaItem}><Eye size={13} /> {post.views?.toLocaleString()} views</span>
          <span className={s.dot}>·</span>
          <span className={s.date}>{date}</span>
        </div>

        {/* Title */}
        <h1 className={s.title}>{post.title}</h1>

        {/* Tags */}
        {post.tags?.length > 0 && (
          <div className={s.tags}>
            <Tag size={13} style={{ color: 'var(--g3)' }} />
            {post.tags.map(tag => (
              <span key={tag} className={s.tag}>{tag}</span>
            ))}
          </div>
        )}

        {/* Body */}
        <div className={s.body}>
          {post.body.split('\n').filter(Boolean).map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        {/* Reactions */}
        <div className={s.reactions}>
          <button className={s.reactBtn}>
            <ThumbsUp size={16} />
            <span>{post.reactions?.likes?.toLocaleString()}</span>
          </button>
          <button className={s.reactBtn}>
            <ThumbsDown size={16} />
            <span>{post.reactions?.dislikes?.toLocaleString()}</span>
          </button>
        </div>

        {/* Back link */}
        <div className={s.footer}>
          <Link to="/blog" className="btn btn-outline">
            <ArrowLeft size={15} /> Back to all posts
          </Link>
        </div>
      </div>
    </div>
  )
}
