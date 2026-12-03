import { NavLink } from 'react-router'
import { useAuth } from '../../hooks/useAuth.js'
import { useWatchlist } from '../../hooks/useWatchlist.js'
import styles from './Header.module.css'

export default function Header({ title }) {
  const { user, isAuth, logout } = useAuth()
  const { count } = useWatchlist()

  return (
    <header className={styles.header}>
      <div className={styles.top}>
        <h1 className={styles.logo}>🎬 {title}</h1>
        <nav className={styles.nav}>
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
          {isAuth ? (
            <span className={styles.user}>
              <span className={styles.name}>👤 {user.firstName}</span>
              <button className={styles.logout} onClick={logout}>
                Вийти
              </button>
            </span>
          ) : (
            <NavLink
              to="/login"
              className={({ isActive }) =>
                isActive ? styles.active : styles.link
              }
            >
              Увійти
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  )
}