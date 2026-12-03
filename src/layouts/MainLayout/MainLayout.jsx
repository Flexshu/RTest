import { Outlet } from 'react-router'
import Header from '../../components/Header/Header.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import styles from './MainLayout.module.css'

export default function MainLayout() {
  return (
    <div className={styles.layout}>
      <Header title="Кінотека Ghibli" />
      <main className={styles.main}>
        <Outlet />
      </main>
      <Footer author="Єгор Коваленко" />
    </div>
  )
}