import s from './ProductSkeleton.module.css'

export default function ProductSkeleton() {
  return (
    <div className={s.card}>
      <div className={`skeleton ${s.img}`} />
      <div className={s.body}>
        <div className={`skeleton ${s.tag}`} />
        <div className={`skeleton ${s.t1}`} />
        <div className={`skeleton ${s.t2}`} />
        <div className={s.meta}>
          <div className={`skeleton ${s.price}`} />
          <div className={`skeleton ${s.stars}`} />
        </div>
      </div>
    </div>
  )
}

export function ProductSkeletonGrid({ count = 8 }) {
  return (
    <div className={s.grid}>
      {Array.from({ length: count }, (_, i) => (
        <ProductSkeleton key={i} />
      ))}
    </div>
  )
}
