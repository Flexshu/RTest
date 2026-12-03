import styles from './FilmCard.module.css'

export default function FilmCard({ film }) {
  return (
    <article className={styles.card}>
      <img className={styles.poster} src={film.image} alt={film.title} />
      <h2 className={styles.title}>{film.title}</h2>
      <p className={styles.meta}>{film.release_date} · {film.director}</p>
      <p className={styles.rating}>🍅 {film.rt_score}%</p>
    </article>
  )
}