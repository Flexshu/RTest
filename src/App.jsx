import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'
import FilmCard from './components/FilmCard/FilmCard.jsx'
import { useFetch } from './hooks/useFetch.js'
import { FILMS_URL } from './api/endpoints.js'
import styles from './App.module.css'

function FilmsCatalog() {
  const { data, isLoading, error } = useFetch(FILMS_URL)

  if (isLoading) {
    return <p>⏳ Завантажуємо фільми...</p>
  }

  if (error) {
    return <p>⚠️ Не вдалося завантажити фільми: {error}</p>
  }

  const films = data

  return (
    <>
      <p className={styles.count}>
        Знайдено: {films.length} з {films.length}
      </p>
      <div className={styles.grid}>
        {films.map((film) => (
          <FilmCard key={film.id} film={film} />
        ))}
      </div>
    </>
  )
}

export default function App() {
  return (
    <>
      <Header title="Кінотека Ghibli" />
      <main>
        <h1>Фільми студії Ghibli</h1>
        <FilmsCatalog />
      </main>
      <Footer author="Єгор Коваленко" />
    </>
  )
}