import { Link, useParams } from 'react-router'
import { useFetch } from '../../hooks/useFetch.js'
import { getFilmUrl } from '../../api/endpoints.js'
import { formatDuration } from '../../utils/formatDuration.js'
import WatchButton from '../../components/WatchButton/WatchButton.jsx'
import styles from './FilmPage.module.css'

export default function FilmPage() {
  const { id } = useParams()
  const { data: film, isLoading, error, status } = useFetch(getFilmUrl(id))

  if (isLoading) {
    return <p>⏳ Завантажуємо фільм...</p>
  }

  if (status === 404) {
    return (
      <>
        <p>Фільм не знайдено</p>
        <Link to="/" className={styles.back}>
          ← До всіх фільмів
        </Link>
      </>
    )
  }

  if (error) {
    return <p>⚠️ Не вдалося завантажити фільм: {error}</p>
  }

  return (
    <article className={styles.page}>
      <Link to="/" className={styles.back}>
        ← До всіх фільмів
      </Link>
      <div className={styles.top}>
        <img
          className={styles.banner}
          src={film.movie_banner}
          alt={`Банер: ${film.title}`}
        />
        <div className={styles.info}>
          <img
            className={styles.poster}
            src={film.image}
            alt={film.title}
          />
          <h1 className={styles.title}>{film.title}</h1>
          <p className={styles.original}>
            {film.original_title} ({film.original_title_romanised})
          </p>
          <p className={styles.meta}>Режисер: {film.director}</p>
          <p className={styles.meta}>Продюсер: {film.producer}</p>
          <p className={styles.meta}>
            Рік: {film.release_date} · {formatDuration(film.running_time)}
          </p>
          <p className={styles.rating}>🍅 {film.rt_score}%</p>
          <div className={styles.button}>
            <WatchButton film={film} />
          </div>
        </div>
      </div>
      <p className={styles.description}>{film.description}</p>
    </article>
  )
}