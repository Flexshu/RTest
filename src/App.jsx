import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'
import { useFetch } from './hooks/useFetch.js'
import { FILMS_URL } from './api/endpoints.js'

function FilmsCatalog() {
  const { data, isLoading, error } = useFetch(FILMS_URL)

  if (isLoading) {
    return <p>⏳ Завантажуємо фільми...</p>
  }

  if (error) {
    return <p>⚠️ Не вдалося завантажити фільми: {error}</p>
  }

  return (
    <ul>
      {data.map((film) => (
        <li key={film.id}>{film.title}</li>
      ))}
    </ul>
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