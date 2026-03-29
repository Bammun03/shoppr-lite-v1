import { useEffect } from 'react'
import { AlertTriangle } from 'lucide-react'
import s from './ConfirmDialog.module.css'

export default function ConfirmDialog({ isOpen, title, message, onConfirm, onCancel, confirmLabel = 'Confirm', dangerous = false }) {
  useEffect(() => {
    if (!isOpen) return
    const fn = e => { if (e.key === 'Escape') onCancel() }
    document.addEventListener('keydown', fn)
    return () => document.removeEventListener('keydown', fn)
  }, [isOpen, onCancel])

  if (!isOpen) return null

  return (
    <div className={s.backdrop} onClick={onCancel}>
      <div className={s.dialog} onClick={e => e.stopPropagation()} role="dialog" aria-modal="true">
        <div className={s.iconWrap}>
          <AlertTriangle size={26} />
        </div>
        <h3 className={s.title}>{title}</h3>
        <p className={s.msg}>{message}</p>
        <div className={s.actions}>
          <button className="btn btn-outline" onClick={onCancel}>Cancel</button>
          <button
            className={`btn ${dangerous ? 'btn-danger' : 'btn-dark'}`}
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
