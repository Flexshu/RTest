import { NavLink } from 'react-router'
import { useWatchlist } from '../../hooks/useWatchlist.js'
import styles from './Header.module.css'

export default function Header({ title }) {
  const { count } = useWatchlist()

  return (
    <header className={styles.header}>
      <div className={styles.top}>
        <h1 className={styles.logo}>🎬 {title}</h1>
        <nav>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? styles.active : styles.link
            }
          >
            Фільми
          </NavLink>
          <NavLink
            to="/watchlist"
            className={({ isActive }) =>
              isActive ? styles.active : styles.link
            }
          >
            Хочу подивитися
            {count > 0 && <span className={styles.badge}>{count}</span>}
          </NavLink>
        </nav>
      </div>
    </header>
  )
}