import { NavLink } from 'react-router'
import styles from './Header.module.css'

export default function Header({ title }) {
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
        </nav>
      </div>
    </header>
  )
}