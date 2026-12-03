import { useWatchlist } from '../../hooks/useWatchlist.js'
import styles from './WatchButton.module.css'

export default function WatchButton({ film }) {
  const { isInList, toggle } = useWatchlist()
  const added = isInList(film.id)

  return (
    <button
      className={added ? styles.added : styles.add}
      onClick={() => toggle(film)}
    >
      {added ? '✓ У списку' : '🎬 Хочу подивитися'}
    </button>
  )
}