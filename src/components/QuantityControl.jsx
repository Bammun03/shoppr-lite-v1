import { Minus, Plus } from 'lucide-react'

export default function QuantityControl({ value, onChange, min = 1, max = 99, size = 'md' }) {
  const w = size === 'sm' ? 32 : 36
  const iconSize = size === 'sm' ? 12 : 14
  return (
    <div className="qty-ctrl">
      <button
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        style={{ width: w, height: w }}
        aria-label="Decrease quantity"
      >
        <Minus size={iconSize} />
      </button>
      <span style={{ minWidth: size === 'sm' ? '36px' : '44px', lineHeight: w + 'px', fontSize: size === 'sm' ? '0.8125rem' : undefined }}>
        {value}
      </span>
      <button
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        style={{ width: w, height: w }}
        aria-label="Increase quantity"
      >
        <Plus size={iconSize} />
      </button>
    </div>
  )
}
