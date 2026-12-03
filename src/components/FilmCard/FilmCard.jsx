import { Link } from 'react-router'
import WatchButton from '../WatchButton/WatchButton.jsx'
import styles from './FilmCard.module.css'

export default function FilmCard({ film }) {
  return (
    <article className={styles.card}>
      <Link to={`/film/${film.id}`} className={styles.media}>
        <img
          className={styles.poster}
          src={film.image}
          alt={film.title}
        />
      </Link>
      <Link to={`/film/${film.id}`} className={styles.title}>
        {film.title}
      </Link>
      <p className={styles.meta}>{film.release_date} · {film.director}</p>
      <p className={styles.rating}>🍅 {film.rt_score}%</p>
      <WatchButton film={film} />
    </article>
  )
}