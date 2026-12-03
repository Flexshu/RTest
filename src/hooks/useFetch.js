import { useState, useEffect } from 'react'

export function useFetch(url) {
  const [data, setData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [status, setStatus] = useState(null)

  useEffect(() => {
    let cancelled = false
    setIsLoading(true)
    setError(null)
    setStatus(null)
    setData(null)
    fetch(url)
      .then((response) => {
        if (!response.ok) {
          setStatus(response.status)
          throw new Error(`Помилка сервера: ${response.status}`)
        }
        return response.json()
      })
      .then((films) => {
        if (!cancelled) {
          setData(films)
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message)
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false)
        }
      })
    return () => {
      cancelled = true
    }
  }, [url])

  return { data, isLoading, error, status }
}