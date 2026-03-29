import { Link } from 'react-router-dom'
import { Clock, Eye, ThumbsUp } from 'lucide-react'
import { truncate, estimateReadTime, syntheticDate } from '../utils/helpers'
import { BLOG_IMAGES } from '../utils/constants'
import s from './BlogCard.module.css'

export default function BlogCard({ post }) {
  const img      = BLOG_IMAGES[post.id % BLOG_IMAGES.length]
  const readTime = estimateReadTime(post.body)
  const date     = syntheticDate(post.id)

  return (
    <Link to={`/blog/${post.id}`} className={s.card}>
      <div className={s.imgWrap}>
        <img src={img} alt={post.title} className={s.img} loading="lazy"
          onError={e => { e.target.style.background = '#e8e8e8' }} />
      </div>
      <div className={s.body}>
        <p className={s.author}>AUTHOR #{post.userId}</p>
        <h3 className={s.title}>{post.title}</h3>
        <p className={s.excerpt}>{truncate(post.body, 100)}</p>
        <div className={s.meta}>
          <span><Clock size={12} /> {readTime} min</span>
          <span><Eye size={12} /> {post.views?.toLocaleString()}</span>
          <span><ThumbsUp size={12} /> {post.reactions?.likes}</span>
          <span className={s.date}>{date}</span>
        </div>
      </div>
    </Link>
  )
}
