import { useState, useEffect } from 'react'
import { WatchlistContext } from './watchlist-context.js'

function loadList() {
  try {
    const saved = localStorage.getItem('watchlist')
    if (!saved) {
      return []
    }
    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export default function WatchlistProvider({ children }) {
  const [list, setList] = useState(loadList)

  useEffect(() => {
    localStorage.setItem('watchlist', JSON.stringify(list))
  }, [list])

  function toggle(film) {
    setList((prev) => {
      if (prev.some((item) => item.id === film.id)) {
        return prev.filter((item) => item.id !== film.id)
      }
      return [
        ...prev,
        {
          id: film.id,
          title: film.title,
          image: film.image,
          release_date: film.release_date,
          director: film.director
        }
      ]
    })
  }

  function isInList(id) {
    return list.some((item) => item.id === id)
  }

  function remove(id) {
    setList((prev) => prev.filter((item) => item.id !== id))
  }

  const value = {
    list,
    count: list.length,
    toggle,
    isInList,
    remove
  }

  return (
    <WatchlistContext.Provider value={value}>
      {children}
    </WatchlistContext.Provider>
  )
}