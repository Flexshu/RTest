import { Link } from 'react-router'
import { useWatchlist } from '../../hooks/useWatchlist.js'
import styles from './WatchlistPage.module.css'

export default function WatchlistPage() {
  const { list, remove } = useWatchlist()

  return (
    <>
      <h1>Хочу подивитися</h1>
      {list.length === 0 ? (
        <>
          <p>Список порожній</p>
          <Link to="/" className={styles.link}>
            До всіх фільмів
          </Link>
        </>
      ) : (
        <ul className={styles.list}>
          {list.map((film) => (
            <li key={film.id} className={styles.item}>
              <img
                className={styles.poster}
                src={film.image}
                alt={film.title}
              />
              <div className={styles.info}>
                <Link to={`/film/${film.id}`} className={styles.title}>
                  {film.title}
                </Link>
                <p className={styles.meta}>
                  {film.release_date} · {film.director}
                </p>
              </div>
              <button
                className={styles.remove}
                onClick={() => remove(film.id)}
              >
                Прибрати
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}