import { Link } from 'react-router'
import styles from './NotFoundPage.module.css'

export default function NotFoundPage() {
  return (
    <div className={styles.page}>
      <h1>404 — сторінку не знайдено</h1>
      <Link to="/" className={styles.back}>
        ← До всіх фільмів
      </Link>
    </div>
  )
}