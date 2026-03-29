import { Truck, CheckCircle2 } from 'lucide-react'
import { formatPrice } from '../utils/helpers'
import { FREE_SHIPPING_THRESHOLD } from '../utils/constants'
import s from './FreeShippingBar.module.css'

export default function FreeShippingBar({ amountToFree, freeProgress }) {
  const eligible = amountToFree === 0
  return (
    <div className={`${s.wrap} ${eligible ? s.eligible : ''}`}>
      <div className={s.header}>
        {eligible
          ? <CheckCircle2 size={16} className={s.iconGreen} />
          : <Truck size={16} className={s.iconGold} />
        }
        <span className={s.label}>
          {eligible
            ? 'You qualify for free shipping!'
            : <>Add <strong>{formatPrice(amountToFree)}</strong> more for free shipping</>
          }
        </span>
      </div>
      <div className={s.track}>
        <div className={s.fill} style={{ width: `${freeProgress}%` }} />
      </div>
      {!eligible && (
        <p className={s.hint}>Free on all orders over {formatPrice(FREE_SHIPPING_THRESHOLD)}</p>
      )}
    </div>
  )
}
