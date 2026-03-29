import { useState, useEffect, useCallback } from 'react'

export function useFetch(url) {
  const [data, setData]       = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState(null)

  const run = useCallback(async () => {
    if (!url) return
    setLoading(true); setError(null); setData(null)
    const ctrl = new AbortController()
    try {
      const res = await fetch(url, { signal: ctrl.signal })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setData(await res.json())
    } catch (e) {
      if (e.name !== 'AbortError') setError(e.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
    return () => ctrl.abort()
  }, [url])

  useEffect(() => {
    let cleanup
    run().then(c => { cleanup = c })
    return () => { if (cleanup) cleanup() }
  }, [run])

  return { data, loading, error, refetch: run }
}
