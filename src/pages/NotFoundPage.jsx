import { Link, useLocation } from 'react-router-dom'
import { ArrowLeft, SearchX } from 'lucide-react'
import s from './NotFoundPage.module.css'

export default function NotFoundPage() {
  const location = useLocation()

  return (
    <div className={s.page}>
      <div className={s.inner}>
        <p className={s.code}>404</p>
        <div className={s.iconWrap}>
          <SearchX size={40} />
        </div>
        <h1 className={s.title}>Page not found</h1>
        <p className={s.sub}>
          The page <code className={s.path}>{location.pathname}</code> doesn't exist
          or has been moved.
        </p>
        <div className={s.actions}>
          <Link to="/"     className="btn btn-dark btn-lg"><ArrowLeft size={15} /> Go Home</Link>
          <Link to="/shop" className="btn btn-outline btn-lg">Browse Shop</Link>
        </div>
      </div>
    </div>
  )
}
