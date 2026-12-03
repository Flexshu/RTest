import { useContext } from 'react'
import { WatchlistContext } from '../context/watchlist-context.js'

export function useWatchlist() {
  return useContext(WatchlistContext)
}